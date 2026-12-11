import {
  getExperiencePillarBySlug,
  getLocalizedExcursions,
  isValidCategorySlug,
  type ExcursionItem,
  type ExcursionItineraryStep,
  type ExperienceCategorySlug,
} from "@/data/excursions";
import {
  getLocalizedTestimonials,
  type TestimonialItem,
} from "@/data/testimonials";
import type { Locale } from "@/lib/i18n/config";
import { getAdminDb } from "@/lib/firebaseAdmin";
import {
  EXCURSION_READINESS_BY_SLUG,
  getDefaultGearChecklist,
  normalizeDifficultyLevel,
  normalizeSeasons,
} from "@/lib/readiness";

function readLocalizedString(
  field: unknown,
  locale: Locale,
  fallbackVal = ""
): string {
  if (typeof field === "string") {
    return field;
  }
  if (field && typeof field === "object") {
    const rec = field as Record<string, unknown>;
    const localized = rec[locale] ?? rec.en;
    if (typeof localized === "string") return localized;
  }
  return fallbackVal;
}

function readLocalizedStringList(
  field: unknown,
  locale: Locale,
  fallbackList: string[]
): string[] {
  if (Array.isArray(field)) {
    return field.map(String).filter(Boolean);
  }
  if (field && typeof field === "object") {
    const rec = field as Record<string, unknown>;
    const localized = rec[locale] ?? rec.en;
    if (Array.isArray(localized)) {
      return localized.map(String).filter(Boolean);
    }
  }
  return fallbackList;
}

function readLocalizedItinerary(
  field: unknown,
  locale: Locale,
  fallbackItinerary: ExcursionItineraryStep[]
): ExcursionItineraryStep[] {
  if (Array.isArray(field)) {
    return field as ExcursionItineraryStep[];
  }
  if (field && typeof field === "object") {
    const rec = field as Record<string, unknown>;
    const localized = rec[locale] ?? rec.en;
    if (Array.isArray(localized)) {
      return localized as ExcursionItineraryStep[];
    }
  }
  return fallbackItinerary;
}

/**
 * Loads live excursions from Cloud Firestore without requiring composite indexes,
 * supporting both multilingual seeded tours and newly added single-language /admin tours.
 * Falls back gracefully to static catalog if Firestore has no documents yet or is unconfigured.
 */
export async function getExcursions(
  locale: Locale = "en"
): Promise<ExcursionItem[]> {
  const fallback = getLocalizedExcursions(locale);
  const db = getAdminDb();
  if (!db) {
    return fallback;
  }

  try {
    // Simple collection read avoids Firestore composite-index errors on fresh databases
    const snap = await db.collection("excursions").get();

    if (snap.empty) {
      return fallback;
    }

    const defaultTemplate = fallback[0];
    const firestoreSlugs = new Set<string>();

    const mapped = snap.docs
      .map((doc) => {
        const data = doc.data();
        const isActive = data.active !== false && data.deleted !== true;
        const order = typeof data.order === "number" ? data.order : 999;

        const slug = String(data.slug || doc.id);
        firestoreSlugs.add(slug);
        firestoreSlugs.add(doc.id);
        const rawCategory = String(data.category || "atlas-hiking");
        const category: ExperienceCategorySlug = isValidCategorySlug(rawCategory)
          ? rawCategory
          : "atlas-hiking";
        const pillar = getExperiencePillarBySlug(category, locale);

        const matchedFallback = fallback.find((f) => f.slug === slug);

        const title = readLocalizedString(
          data.title,
          locale,
          matchedFallback?.title || "Morocco Excursion"
        );
        const summary = readLocalizedString(
          data.summary,
          locale,
          matchedFallback?.summary || ""
        );

        const defaultStepsForCustom: ExcursionItineraryStep[] =
          matchedFallback?.itinerary || [
            {
              step: readLocalizedString(data.duration, locale, "Full Trip"),
              title,
              detail:
                summary ||
                "Private guided departure tailored around your dates and travel pace with our local Amazigh team.",
            },
          ];

        const difficultyStr = readLocalizedString(
          data.difficulty,
          locale,
          matchedFallback?.difficulty || "Moderate"
        );
        const overnightStyle = readLocalizedString(
          data.overnightStyle,
          locale,
          matchedFallback?.overnightStyle || ""
        );
        const slugReadiness = EXCURSION_READINESS_BY_SLUG[slug];
        const difficultyLevel =
          typeof data.difficultyLevel === "string" && data.difficultyLevel.trim()
            ? normalizeDifficultyLevel(data.difficultyLevel)
            : matchedFallback?.difficultyLevel ||
              slugReadiness?.difficultyLevel ||
              normalizeDifficultyLevel(difficultyStr);
        const rawAlt =
          typeof data.maxAltitudeMeters === "number" &&
          Number.isFinite(data.maxAltitudeMeters) &&
          data.maxAltitudeMeters > 0
            ? Math.round(data.maxAltitudeMeters)
            : matchedFallback?.maxAltitudeMeters ??
              slugReadiness?.maxAltitudeMeters;
        const bestSeasons = normalizeSeasons(
          data.bestSeasons ??
            matchedFallback?.bestSeasons ??
            slugReadiness?.bestSeasons,
          category
        );
        const customGear = readLocalizedStringList(data.gearChecklist, locale, []);
        const gearChecklist =
          customGear.length > 0
            ? customGear
            : matchedFallback?.gearChecklist ||
              getDefaultGearChecklist(category, locale);

        const item: ExcursionItem = {
          id: doc.id,
          slug,
          title,
          category,
          categoryLabel: pillar.title,
          duration: readLocalizedString(
            data.duration,
            locale,
            matchedFallback?.duration || "1 Full Day"
          ),
          location: readLocalizedString(
            data.location,
            locale,
            matchedFallback?.location || "High Atlas, Morocco"
          ),
          groupType: readLocalizedString(
            data.groupType,
            locale,
            matchedFallback?.groupType || "Private"
          ),
          difficulty: difficultyStr,
          difficultyLevel,
          ...(overnightStyle ? { overnightStyle } : {}),
          maxAltitudeMeters: rawAlt,
          bestSeasons,
          gearChecklist,
          priceEur: Number(data.priceEur ?? matchedFallback?.priceEur ?? 0),
          image: String(
            data.image || matchedFallback?.image || "/images/atlas-hiking.jpg"
          ),
          galleryImages:
            Array.isArray(data.galleryImages) && data.galleryImages.length > 0
              ? data.galleryImages.map(String).filter(Boolean)
              : matchedFallback?.galleryImages,
          summary,
          seoDescription: summary || title,
          highlights: readLocalizedStringList(
            data.highlights,
            locale,
            matchedFallback?.highlights || []
          ),
          itinerary: readLocalizedItinerary(
            data.itinerary,
            locale,
            defaultStepsForCustom
          ),
          included: readLocalizedStringList(
            data.included,
            locale,
            matchedFallback?.included || defaultTemplate.included
          ),
          excluded: readLocalizedStringList(
            data.excluded,
            locale,
            matchedFallback?.excluded || defaultTemplate.excluded
          ),
          goodToKnow: readLocalizedStringList(
            data.goodToKnow,
            locale,
            matchedFallback?.goodToKnow || []
          ),
          featured: Boolean(data.featured),
        };

        return { isActive, order, createdAt: String(data.createdAt || ""), item };
      })
      .filter((entry) => entry.isActive)
      .sort((a, b) => {
        if (a.order !== b.order) return a.order - b.order;
        return b.createdAt.localeCompare(a.createdAt);
      })
      .map((entry) => entry.item);

    // Append any newly added built-in catalog excursions not yet present in Firestore
    // (respects Firestore active:false / deleted:true flags because their slugs are in firestoreSlugs)
    const missingBuiltIn = fallback.filter((f) => !firestoreSlugs.has(f.slug));

    return [...mapped, ...missingBuiltIn];
  } catch (error) {
    console.warn("[excursionsRepo] Firestore fallback triggered:", error);
    return fallback;
  }
}

export async function getExcursionBySlug(
  slug: string,
  locale: Locale = "en"
): Promise<ExcursionItem | null> {
  const list = await getExcursions(locale);
  const found = list.find((item) => item.slug === slug);
  if (found) return found;
  // Fallback to static catalog so newly added built-in tours never 404 before /admin seed
  const fallback = getLocalizedExcursions(locale);
  return fallback.find((item) => item.slug === slug) || null;
}

export async function getTestimonials(
  locale: Locale = "en"
): Promise<TestimonialItem[]> {
  const fallback = getLocalizedTestimonials(locale);
  const db = getAdminDb();
  if (!db) {
    return fallback;
  }

  try {
    const snap = await db.collection("testimonials").get();

    if (snap.empty) {
      return fallback;
    }

    const published = snap.docs
      .filter((doc) => doc.data().published !== false)
      .sort((a, b) =>
        String(b.data().createdAt || "").localeCompare(
          String(a.data().createdAt || "")
        )
      )
      .slice(0, 9)
      .map((doc) => {
        const data = doc.data();
        return {
          id: doc.id,
          author: String(data.author || "Guest"),
          country: String(data.country || ""),
          tourTaken: String(data.tourTaken || "Morocco Tour"),
          rating: Number(data.rating || 5),
          quote: String(data.quote || ""),
          dateLabel: String(data.dateLabel || ""),
        } satisfies TestimonialItem;
      });

    return published.length > 0 ? published : fallback;
  } catch (error) {
    console.warn("[excursionsRepo] Testimonials fallback triggered:", error);
    return fallback;
  }
}
