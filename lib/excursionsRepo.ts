import {
  getLocalizedExcursions,
  type ExcursionItem,
  type ExperienceCategorySlug,
} from "@/data/excursions";
import {
  getLocalizedTestimonials,
  type TestimonialItem,
} from "@/data/testimonials";
import type { Locale } from "@/lib/i18n/config";
import { getAdminDb } from "@/lib/firebaseAdmin";

export async function getExcursions(locale: Locale = "en"): Promise<ExcursionItem[]> {
  const fallback = getLocalizedExcursions(locale);
  const db = getAdminDb();
  if (!db) {
    return fallback;
  }

  try {
    const snap = await db
      .collection("excursions")
      .where("active", "==", true)
      .orderBy("order", "asc")
      .get();

    if (snap.empty) {
      return fallback;
    }

    return snap.docs.map((doc) => {
      const data = doc.data();
      const locField = (field: unknown, defaultVal = "") => {
        if (field && typeof field === "object" && locale in (field as Record<string, unknown>)) {
          return String((field as Record<string, unknown>)[locale] || defaultVal);
        }
        return typeof field === "string" ? field : defaultVal;
      };

      const matchingFallback = fallback.find((f) => f.slug === data.slug) || fallback[0];

      return {
        id: doc.id,
        slug: String(data.slug || doc.id),
        title: locField(data.title, matchingFallback.title),
        category: (data.category as ExperienceCategorySlug) || "atlas-hiking",
        categoryLabel: locField(data.categoryLabel, matchingFallback.categoryLabel),
        duration: locField(data.duration, matchingFallback.duration),
        location: locField(data.location, matchingFallback.location),
        groupType: locField(data.groupType, matchingFallback.groupType),
        difficulty: locField(data.difficulty, matchingFallback.difficulty),
        priceEur: Number(data.priceEur || matchingFallback.priceEur),
        image: String(data.image || matchingFallback.image),
        summary: locField(data.summary, matchingFallback.summary),
        seoDescription: locField(data.seoDescription, matchingFallback.seoDescription),
        highlights: Array.isArray(data.highlights)
          ? data.highlights.map(String)
          : matchingFallback.highlights,
        itinerary: matchingFallback.itinerary,
        included: matchingFallback.included,
        excluded: matchingFallback.excluded,
        featured: Boolean(data.featured),
      } satisfies ExcursionItem;
    });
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
  return list.find((item) => item.slug === slug) || null;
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
    const snap = await db
      .collection("testimonials")
      .where("published", "==", true)
      .limit(6)
      .get();

    if (snap.empty) {
      return fallback;
    }

    return snap.docs.map((doc) => {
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
  } catch (error) {
    console.warn("[excursionsRepo] Testimonials fallback triggered:", error);
    return fallback;
  }
}
