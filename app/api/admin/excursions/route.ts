import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import {
  getAllExcursionSlugs,
  getLocalizedExcursions,
  type ExcursionItem,
} from "@/data/excursions";
import { requireAdmin, requireDb } from "@/lib/adminAuth";
import { invalidateExcursionsCache } from "@/lib/excursionsRepo";
import { locales, type Locale } from "@/lib/i18n/config";
import {
  normalizeDifficultyLevel,
  normalizeSeasons,
} from "@/lib/readiness";
import type {
  AdminExcursion,
  AdminExcursionLocaleFields,
  AdminExcursionLocalizedMap,
  AdminItineraryStep,
} from "@/components/admin/AdminTypes";

function revalidatePublicCatalog() {
  invalidateExcursionsCache();
  // Revalidate entire localized site tree (home, /excursions, /experiences/*, /excursions/*)
  revalidatePath("/", "layout");
}

function readLocStr(
  value: unknown,
  locale: Locale,
  fallback = ""
): string {
  if (typeof value === "string") return value;
  if (value && typeof value === "object") {
    const rec = value as Record<string, unknown>;
    const byLoc = rec[locale];
    if (typeof byLoc === "string" && byLoc.trim().length > 0) return byLoc;
    const byEn = rec.en;
    if (typeof byEn === "string" && byEn.trim().length > 0) return byEn;
    if (typeof byLoc === "string") return byLoc;
  }
  return fallback;
}

function readLocStrArray(
  value: unknown,
  locale: Locale,
  fallback: string[] = []
): string[] {
  if (Array.isArray(value)) return value.map(String).filter(Boolean);
  if (value && typeof value === "object") {
    const rec = value as Record<string, unknown>;
    const byLoc = rec[locale];
    if (Array.isArray(byLoc) && byLoc.length > 0) {
      return byLoc.map(String).filter(Boolean);
    }
    const byEn = rec.en;
    if (Array.isArray(byEn) && byEn.length > 0) {
      return byEn.map(String).filter(Boolean);
    }
  }
  return fallback;
}

function normalizeSteps(raw: unknown): AdminItineraryStep[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((entry) => {
      if (!entry || typeof entry !== "object") return null;
      const obj = entry as Record<string, unknown>;
      const step = String(obj.step || "").trim();
      const title = String(obj.title || "").trim();
      const detail = String(obj.detail || "").trim();
      if (!step && !title && !detail) return null;
      return { step, title, detail };
    })
    .filter((s): s is AdminItineraryStep => s !== null);
}

function readLocItinerary(
  value: unknown,
  locale: Locale,
  fallback: AdminItineraryStep[] = []
): AdminItineraryStep[] {
  if (Array.isArray(value)) {
    const parsed = normalizeSteps(value);
    return parsed.length > 0 ? parsed : fallback;
  }
  if (value && typeof value === "object") {
    const rec = value as Record<string, unknown>;
    const byLoc = normalizeSteps(rec[locale]);
    if (byLoc.length > 0) return byLoc;
    const byEn = normalizeSteps(rec.en);
    if (byEn.length > 0) return byEn;
  }
  return fallback;
}

function buildBuiltinMapsBySlug(): Record<
  string,
  Record<Locale, ExcursionItem>
> {
  const bySlug: Record<string, Record<Locale, ExcursionItem>> = {};
  for (const loc of locales) {
    const list = getLocalizedExcursions(loc, { includeHidden: true });
    for (const item of list) {
      if (!bySlug[item.slug]) {
        bySlug[item.slug] = {} as Record<Locale, ExcursionItem>;
      }
      bySlug[item.slug][loc] = item;
    }
  }
  return bySlug;
}

function buildLocalizedFromData(
  d: Record<string, unknown>,
  fallbackByLocale?: Record<Locale, ExcursionItem>
): AdminExcursionLocalizedMap {
  const out = {} as AdminExcursionLocalizedMap;
  for (const loc of locales) {
    const fb = fallbackByLocale?.[loc] ?? fallbackByLocale?.en;
    out[loc] = {
      title: readLocStr(d.title, loc, fb?.title || ""),
      duration: readLocStr(d.duration, loc, fb?.duration || "1 Full Day"),
      location: readLocStr(d.location, loc, fb?.location || "High Atlas, Morocco"),
      groupType: readLocStr(d.groupType, loc, fb?.groupType || "Private"),
      difficulty: readLocStr(d.difficulty, loc, fb?.difficulty || "Moderate"),
      overnightStyle: readLocStr(
        d.overnightStyle,
        loc,
        fb?.overnightStyle || ""
      ),
      summary: readLocStr(d.summary, loc, fb?.summary || ""),
      highlights: readLocStrArray(d.highlights, loc, fb?.highlights || []),
      itinerary: readLocItinerary(d.itinerary, loc, fb?.itinerary || []),
      included: readLocStrArray(d.included, loc, fb?.included || []),
      excluded: readLocStrArray(d.excluded, loc, fb?.excluded || []),
      goodToKnow: readLocStrArray(d.goodToKnow, loc, fb?.goodToKnow || []),
      gearChecklist: readLocStrArray(
        d.gearChecklist,
        loc,
        fb?.gearChecklist || []
      ),
    };
  }
  return out;
}

function sanitizeIncomingLocalized(
  rawLocalized: unknown
): AdminExcursionLocalizedMap | null {
  if (!rawLocalized || typeof rawLocalized !== "object") return null;
  const map = rawLocalized as Record<string, unknown>;
  const enRaw = (map.en || {}) as Record<string, unknown>;

  const cleanStrList = (val: unknown): string[] => {
    if (Array.isArray(val)) {
      return val.map((v) => String(v || "").trim()).filter(Boolean);
    }
    if (typeof val === "string") {
      return val
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean);
    }
    return [];
  };

  const out = {} as AdminExcursionLocalizedMap;
  for (const loc of locales) {
    const src = (map[loc] || {}) as Record<string, unknown>;
    const pickStr = (key: string) => {
      const v = typeof src[key] === "string" ? (src[key] as string).trim() : "";
      if (v) return v;
      return typeof enRaw[key] === "string" ? (enRaw[key] as string).trim() : "";
    };
    const pickList = (key: string) => {
      const v = cleanStrList(src[key]);
      if (v.length > 0) return v;
      return cleanStrList(enRaw[key]);
    };
    const pickSteps = () => {
      const v = normalizeSteps(src.itinerary);
      if (v.length > 0) return v;
      return normalizeSteps(enRaw.itinerary);
    };

    out[loc] = {
      title: pickStr("title"),
      duration: pickStr("duration"),
      location: pickStr("location"),
      groupType: pickStr("groupType"),
      difficulty: pickStr("difficulty"),
      overnightStyle: pickStr("overnightStyle"),
      summary: pickStr("summary"),
      highlights: pickList("highlights"),
      itinerary: pickSteps(),
      included: pickList("included"),
      excluded: pickList("excluded"),
      goodToKnow: pickList("goodToKnow"),
      gearChecklist: pickList("gearChecklist"),
    };
  }
  return out;
}

function splitLocalizedMapToFirestoreFields(
  localized: AdminExcursionLocalizedMap
): Record<string, unknown> {
  const keys: Array<keyof AdminExcursionLocaleFields> = [
    "title",
    "duration",
    "location",
    "groupType",
    "difficulty",
    "overnightStyle",
    "summary",
    "highlights",
    "itinerary",
    "included",
    "excluded",
    "goodToKnow",
    "gearChecklist",
  ];

  const result: Record<string, unknown> = {};
  for (const key of keys) {
    const perLocale: Record<string, unknown> = {};
    for (const loc of locales) {
      perLocale[loc] = localized[loc][key];
    }
    result[key] = perLocale;
  }
  return result;
}

export async function GET(request: NextRequest) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const db = requireDb();
  if (!db) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  try {
    const snap = await db.collection("excursions").get();
    const builtinBySlug = buildBuiltinMapsBySlug();
    const seenSlugs = new Set<string>();
    const deletedSlugs = new Set<string>();

    const items: Array<AdminExcursion & { createdAt: string }> = [];

    for (const doc of snap.docs) {
      const d = doc.data();
      const slug = String(d.slug || doc.id);
      if (d.deleted === true) {
        deletedSlugs.add(slug);
        deletedSlugs.add(doc.id);
        continue;
      }

      seenSlugs.add(slug);
      seenSlugs.add(doc.id);

      const fbByLocale = builtinBySlug[slug];
      const fbEn = fbByLocale?.en;
      const localized = buildLocalizedFromData(d, fbByLocale);
      const en = localized.en;

      const galleryImages =
        Array.isArray(d.galleryImages) && d.galleryImages.length > 0
          ? d.galleryImages.map(String).filter(Boolean)
          : fbEn?.galleryImages || [];

      items.push({
        id: doc.id,
        slug,
        title: en.title || doc.id,
        category: String(d.category || fbEn?.category || "atlas-hiking"),
        categoryLabel: readLocStr(
          d.categoryLabel,
          "en",
          fbEn?.categoryLabel || "Atlas Hiking & Trekking"
        ),
        duration: en.duration || "1 Full Day",
        location: en.location || "High Atlas, Morocco",
        groupType: en.groupType || "Private",
        difficulty: en.difficulty || "Moderate",
        difficultyLevel: normalizeDifficultyLevel(
          d.difficultyLevel ?? fbEn?.difficultyLevel ?? en.difficulty
        ),
        overnightStyle: en.overnightStyle,
        maxAltitudeMeters:
          typeof d.maxAltitudeMeters === "number" && d.maxAltitudeMeters > 0
            ? Math.round(d.maxAltitudeMeters)
            : fbEn?.maxAltitudeMeters,
        bestSeasons: normalizeSeasons(
          d.bestSeasons ?? fbEn?.bestSeasons,
          String(d.category || fbEn?.category || "atlas-hiking")
        ),
        gearChecklist: en.gearChecklist,
        priceEur: Number(d.priceEur ?? fbEn?.priceEur ?? 0),
        groupDiscountStepEur:
          typeof d.groupDiscountStepEur === "number" &&
          Number.isFinite(d.groupDiscountStepEur) &&
          d.groupDiscountStepEur >= 0
            ? d.groupDiscountStepEur
            : fbEn?.groupDiscountStepEur,
        soloSupplementEur:
          typeof d.soloSupplementEur === "number" &&
          Number.isFinite(d.soloSupplementEur) &&
          d.soloSupplementEur >= 0
            ? d.soloSupplementEur
            : fbEn?.soloSupplementEur,
        image: String(d.image || fbEn?.image || "/images/atlas-hiking.jpg"),
        galleryImages,
        summary: en.summary,
        highlights: en.highlights,
        itinerary: en.itinerary,
        included: en.included,
        excluded: en.excluded,
        goodToKnow: en.goodToKnow,
        localized,
        active: d.active !== false,
        featured: Boolean(d.featured),
        order: typeof d.order === "number" ? d.order : 99,
        createdAt: String(d.createdAt || ""),
      });
    }

    // Also include built-in catalog excursions not yet saved in Firestore (unless soft-deleted)
    const builtinEnList = getLocalizedExcursions("en", { includeHidden: true });
    builtinEnList.forEach((fbEn, idx) => {
      if (seenSlugs.has(fbEn.slug) || deletedSlugs.has(fbEn.slug)) return;
      const fbByLocale = builtinBySlug[fbEn.slug];
      const localized = buildLocalizedFromData({}, fbByLocale);
      const en = localized.en;
      items.push({
        id: fbEn.slug,
        slug: fbEn.slug,
        title: en.title,
        category: fbEn.category,
        categoryLabel: fbEn.categoryLabel,
        duration: en.duration,
        location: en.location,
        groupType: en.groupType,
        difficulty: en.difficulty,
        difficultyLevel: fbEn.difficultyLevel,
        overnightStyle: en.overnightStyle,
        maxAltitudeMeters: fbEn.maxAltitudeMeters,
        bestSeasons: fbEn.bestSeasons,
        gearChecklist: en.gearChecklist,
        priceEur: fbEn.priceEur,
        groupDiscountStepEur: fbEn.groupDiscountStepEur,
        soloSupplementEur: fbEn.soloSupplementEur,
        image: fbEn.image,
        galleryImages: fbEn.galleryImages || [],
        summary: en.summary,
        highlights: en.highlights,
        itinerary: en.itinerary,
        included: en.included,
        excluded: en.excluded,
        goodToKnow: en.goodToKnow,
        localized,
        active: fbEn.defaultActive !== false,
        featured: Boolean(fbEn.featured),
        order: 100 + idx,
        createdAt: "",
      });
    });

    items.sort((a, b) => {
      if (a.order !== b.order) return a.order - b.order;
      return b.createdAt.localeCompare(a.createdAt);
    });

    return NextResponse.json({ items });
  } catch (error) {
    console.error("[api/admin/excursions] GET error:", error);
    return NextResponse.json(
      { error: "Failed to load excursions." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const db = requireDb();
  if (!db) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const localized = sanitizeIncomingLocalized(body.localized);
    const title = localized
      ? localized.en.title
      : String(body.title || "").trim();
    if (!title) {
      return NextResponse.json({ error: "Title is required." }, { status: 400 });
    }

    const rawSlug = String(body.slug || title)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    const docRef = rawSlug
      ? db.collection("excursions").doc(rawSlug)
      : db.collection("excursions").doc();

    const localizedFields = localized
      ? splitLocalizedMapToFirestoreFields(localized)
      : {
          title,
          duration: String(body.duration || "1 Full Day").trim(),
          location: String(body.location || "High Atlas, Morocco").trim(),
          groupType: String(body.groupType || "Private").trim(),
          difficulty: String(body.difficulty || "Moderate").trim(),
          overnightStyle: String(body.overnightStyle || "").trim(),
          summary: String(body.summary || "").trim(),
          highlights: Array.isArray(body.highlights)
            ? body.highlights.map(String).filter(Boolean)
            : String(body.highlights || "")
                .split("\n")
                .map((s) => s.trim())
                .filter(Boolean),
          itinerary: normalizeSteps(body.itinerary),
          included: Array.isArray(body.included)
            ? body.included.map(String).filter(Boolean)
            : [],
          excluded: Array.isArray(body.excluded)
            ? body.excluded.map(String).filter(Boolean)
            : [],
          goodToKnow: Array.isArray(body.goodToKnow)
            ? body.goodToKnow.map(String).filter(Boolean)
            : [],
          gearChecklist: Array.isArray(body.gearChecklist)
            ? body.gearChecklist.map(String).filter(Boolean)
            : String(body.gearChecklist || "")
                .split("\n")
                .map((s) => s.trim())
                .filter(Boolean),
        };

    const record = {
      slug: rawSlug || docRef.id,
      category: String(body.category || "atlas-hiking"),
      categoryLabel: String(body.categoryLabel || "Atlas Hiking & Trekking"),
      difficultyLevel: normalizeDifficultyLevel(
        body.difficultyLevel ?? (localized ? localized.en.difficulty : body.difficulty)
      ),
      maxAltitudeMeters:
        Number(body.maxAltitudeMeters) > 0
          ? Math.round(Number(body.maxAltitudeMeters))
          : null,
      bestSeasons: normalizeSeasons(
        body.bestSeasons,
        String(body.category || "atlas-hiking")
      ),
      priceEur: Math.max(0, Number(body.priceEur || 0)),
      groupDiscountStepEur:
        body.groupDiscountStepEur !== undefined &&
        Number.isFinite(Number(body.groupDiscountStepEur))
          ? Math.max(0, Math.round(Number(body.groupDiscountStepEur)))
          : 15,
      soloSupplementEur:
        body.soloSupplementEur !== undefined &&
        body.soloSupplementEur !== null &&
        Number.isFinite(Number(body.soloSupplementEur))
          ? Math.max(0, Math.round(Number(body.soloSupplementEur)))
          : null,
      image: String(body.image || "/images/atlas-hiking.jpg").trim(),
      galleryImages: Array.isArray(body.galleryImages)
        ? body.galleryImages.map(String).map((s) => s.trim()).filter(Boolean)
        : [],
      ...localizedFields,
      active: body.active !== false,
      featured: body.featured !== false,
      deleted: false,
      order: Number(body.order ?? 0),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    await docRef.set(record);
    revalidatePublicCatalog();

    const en = localized ? localized.en : buildLocalizedFromData(record).en;
    const responseItem: AdminExcursion = {
      id: docRef.id,
      slug: record.slug,
      title: en.title,
      category: record.category,
      categoryLabel: record.categoryLabel,
      duration: en.duration,
      location: en.location,
      groupType: en.groupType,
      difficulty: en.difficulty,
      difficultyLevel: record.difficultyLevel,
      overnightStyle: en.overnightStyle,
      maxAltitudeMeters: record.maxAltitudeMeters ?? undefined,
      bestSeasons: record.bestSeasons,
      gearChecklist: en.gearChecklist,
      priceEur: record.priceEur,
      groupDiscountStepEur: record.groupDiscountStepEur,
      soloSupplementEur: record.soloSupplementEur ?? undefined,
      image: record.image,
      galleryImages: record.galleryImages,
      summary: en.summary,
      highlights: en.highlights,
      itinerary: en.itinerary,
      included: en.included,
      excluded: en.excluded,
      goodToKnow: en.goodToKnow,
      localized: localized || buildLocalizedFromData(record),
      active: record.active,
      featured: record.featured,
      order: record.order,
    };

    return NextResponse.json(
      { ok: true, item: responseItem },
      { status: 201 }
    );
  } catch (error) {
    console.error("[api/admin/excursions] POST error:", error);
    return NextResponse.json(
      { error: "Failed to save excursion." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const db = requireDb();
  if (!db) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const id = String(body.id || "").trim();
    if (!id) {
      return NextResponse.json({ error: "Missing excursion ID." }, { status: 400 });
    }

    const update: Record<string, unknown> = {
      slug: String(body.slug || id),
      updatedAt: new Date().toISOString(),
    };

    const localized = sanitizeIncomingLocalized(body.localized);
    if (localized) {
      Object.assign(update, splitLocalizedMapToFirestoreFields(localized));
    } else {
      const fields = [
        "title",
        "duration",
        "location",
        "groupType",
        "difficulty",
        "overnightStyle",
        "summary",
      ];
      for (const key of fields) {
        if (typeof body[key] === "string") {
          update[key] = (body[key] as string).trim();
        }
      }
      if (Array.isArray(body.highlights)) {
        update.highlights = body.highlights.map(String).filter(Boolean);
      }
      if (Array.isArray(body.itinerary)) {
        update.itinerary = normalizeSteps(body.itinerary);
      }
      if (Array.isArray(body.included)) {
        update.included = body.included.map(String).filter(Boolean);
      }
      if (Array.isArray(body.excluded)) {
        update.excluded = body.excluded.map(String).filter(Boolean);
      }
      if (Array.isArray(body.goodToKnow)) {
        update.goodToKnow = body.goodToKnow.map(String).filter(Boolean);
      }
      if (Array.isArray(body.gearChecklist)) {
        update.gearChecklist = body.gearChecklist.map(String).filter(Boolean);
      }
    }

    if (typeof body.category === "string") update.category = body.category.trim();
    if (typeof body.categoryLabel === "string") {
      update.categoryLabel = body.categoryLabel.trim();
    }
    if (typeof body.image === "string") update.image = body.image.trim();
    if (body.priceEur !== undefined) update.priceEur = Math.max(0, Number(body.priceEur));
    if (body.groupDiscountStepEur !== undefined) {
      const parsed = Number(body.groupDiscountStepEur);
      if (Number.isFinite(parsed) && parsed >= 0) {
        update.groupDiscountStepEur = Math.round(parsed);
      }
    }
    if (body.soloSupplementEur !== undefined) {
      if (body.soloSupplementEur === null || body.soloSupplementEur === "") {
        update.soloSupplementEur = null;
      } else {
        const parsed = Number(body.soloSupplementEur);
        if (Number.isFinite(parsed) && parsed >= 0) {
          update.soloSupplementEur = Math.round(parsed);
        }
      }
    }
    if (body.order !== undefined) update.order = Number(body.order);
    if (typeof body.active === "boolean") update.active = body.active;
    if (typeof body.featured === "boolean") update.featured = body.featured;
    if (typeof body.difficultyLevel === "string") {
      update.difficultyLevel = normalizeDifficultyLevel(body.difficultyLevel);
    }
    if (body.maxAltitudeMeters !== undefined) {
      const parsedAlt = Number(body.maxAltitudeMeters);
      update.maxAltitudeMeters =
        Number.isFinite(parsedAlt) && parsedAlt > 0 ? Math.round(parsedAlt) : null;
    }
    if (Array.isArray(body.bestSeasons)) {
      update.bestSeasons = normalizeSeasons(body.bestSeasons);
    }
    if (Array.isArray(body.galleryImages)) {
      update.galleryImages = body.galleryImages
        .map(String)
        .map((s) => s.trim())
        .filter(Boolean);
    }

    await db.collection("excursions").doc(id).set(update, { merge: true });
    revalidatePublicCatalog();
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[api/admin/excursions] PATCH error:", error);
    return NextResponse.json(
      { error: "Failed to update excursion." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const db = requireDb();
  if (!db) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  const id = request.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing excursion ID." }, { status: 400 });
  }

  try {
    const builtInSlugs = new Set(getAllExcursionSlugs({ includeHidden: true }));
    if (builtInSlugs.has(id)) {
      await db.collection("excursions").doc(id).set(
        {
          slug: id,
          active: false,
          deleted: true,
          updatedAt: new Date().toISOString(),
        },
        { merge: true }
      );
    } else {
      await db.collection("excursions").doc(id).delete();
    }
    revalidatePublicCatalog();
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[api/admin/excursions] DELETE error:", error);
    return NextResponse.json(
      { error: "Failed to delete excursion." },
      { status: 500 }
    );
  }
}
