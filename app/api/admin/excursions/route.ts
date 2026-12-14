import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { getAllExcursionSlugs } from "@/data/excursions";
import { requireAdmin, requireDb } from "@/lib/adminAuth";
import {
  normalizeDifficultyLevel,
  normalizeSeasons,
} from "@/lib/readiness";

function revalidatePublicCatalog() {
  // Revalidate entire localized site tree (home, /excursions, /experiences/*, /excursions/*)
  revalidatePath("/", "layout");
}

function toAdminString(value: unknown, fallback = ""): string {
  if (typeof value === "string") return value;
  if (value && typeof value === "object") {
    const rec = value as Record<string, unknown>;
    if (typeof rec.en === "string") return rec.en;
  }
  return fallback;
}

function toAdminStringArray(value: unknown): string[] {
  if (Array.isArray(value)) return value.map(String).filter(Boolean);
  if (value && typeof value === "object") {
    const rec = value as Record<string, unknown>;
    if (Array.isArray(rec.en)) return rec.en.map(String).filter(Boolean);
  }
  return [];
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
    const items = snap.docs
      .filter((doc) => doc.data().deleted !== true)
      .map((doc) => {
        const d = doc.data();
        return {
          id: doc.id,
          slug: String(d.slug || doc.id),
          title: toAdminString(d.title, doc.id),
          category: String(d.category || "atlas-hiking"),
          categoryLabel: toAdminString(d.categoryLabel, "Atlas Hiking & Trekking"),
          duration: toAdminString(d.duration, "1 Full Day"),
          location: toAdminString(d.location, "High Atlas, Morocco"),
          groupType: toAdminString(d.groupType, "Private"),
          difficulty: toAdminString(d.difficulty, "Moderate"),
          difficultyLevel: normalizeDifficultyLevel(
            d.difficultyLevel ?? toAdminString(d.difficulty, "Moderate")
          ),
          maxAltitudeMeters:
            typeof d.maxAltitudeMeters === "number" && d.maxAltitudeMeters > 0
              ? Math.round(d.maxAltitudeMeters)
              : undefined,
          bestSeasons: normalizeSeasons(
            d.bestSeasons,
            String(d.category || "atlas-hiking")
          ),
          gearChecklist: toAdminStringArray(d.gearChecklist),
          priceEur: Number(d.priceEur || 0),
          image: String(d.image || "/images/atlas-hiking.jpg"),
          galleryImages: Array.isArray(d.galleryImages)
            ? d.galleryImages.map(String).filter(Boolean)
            : [],
          summary: toAdminString(d.summary, ""),
          highlights: toAdminStringArray(d.highlights),
          active: d.active !== false,
          featured: Boolean(d.featured),
          order: typeof d.order === "number" ? d.order : 99,
          createdAt: String(d.createdAt || ""),
        };
      })
      .sort((a, b) => {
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
    const title = String(body.title || "").trim();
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
    const record = {
      slug: rawSlug || docRef.id,
      title,
      category: String(body.category || "atlas-hiking"),
      categoryLabel: String(body.categoryLabel || "Atlas Hiking & Trekking"),
      duration: String(body.duration || "1 Full Day").trim(),
      location: String(body.location || "High Atlas, Morocco").trim(),
      groupType: String(body.groupType || "Private").trim(),
      difficulty: String(body.difficulty || "Moderate").trim(),
      difficultyLevel: normalizeDifficultyLevel(
        body.difficultyLevel ?? body.difficulty
      ),
      maxAltitudeMeters:
        Number(body.maxAltitudeMeters) > 0
          ? Math.round(Number(body.maxAltitudeMeters))
          : null,
      bestSeasons: normalizeSeasons(
        body.bestSeasons,
        String(body.category || "atlas-hiking")
      ),
      gearChecklist: Array.isArray(body.gearChecklist)
        ? body.gearChecklist.map(String).filter(Boolean)
        : String(body.gearChecklist || "")
            .split("\n")
            .map((s) => s.trim())
            .filter(Boolean),
      priceEur: Math.max(0, Number(body.priceEur || 0)),
      image: String(body.image || "/images/atlas-hiking.jpg").trim(),
      galleryImages: Array.isArray(body.galleryImages)
        ? body.galleryImages.map(String).map((s) => s.trim()).filter(Boolean)
        : [],
      summary: String(body.summary || "").trim(),
      highlights: Array.isArray(body.highlights)
        ? body.highlights.map(String).filter(Boolean)
        : String(body.highlights || "")
            .split("\n")
            .map((s) => s.trim())
            .filter(Boolean),
      active: body.active !== false,
      featured: body.featured !== false,
      order: Number(body.order ?? 0),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    await docRef.set(record);
    revalidatePublicCatalog();

    return NextResponse.json(
      { ok: true, item: { id: docRef.id, ...record } },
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
      updatedAt: new Date().toISOString(),
    };

    const fields = [
      "title",
      "category",
      "categoryLabel",
      "duration",
      "location",
      "groupType",
      "difficulty",
      "image",
      "summary",
    ];
    for (const key of fields) {
      if (typeof body[key] === "string") {
        update[key] = (body[key] as string).trim();
      }
    }
    if (body.priceEur !== undefined) update.priceEur = Math.max(0, Number(body.priceEur));
    if (body.order !== undefined) update.order = Number(body.order);
    if (typeof body.active === "boolean") update.active = body.active;
    if (typeof body.featured === "boolean") update.featured = body.featured;
    if (Array.isArray(body.highlights)) {
      update.highlights = body.highlights.map(String).filter(Boolean);
    }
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
    if (Array.isArray(body.gearChecklist)) {
      update.gearChecklist = body.gearChecklist.map(String).filter(Boolean);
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
    const builtInSlugs = new Set(getAllExcursionSlugs());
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
