import { getAdminDb } from "@/lib/firebaseAdmin";
import {
  isValidCategorySlug,
  type ExperienceCategorySlug,
} from "@/data/excursions";
import { getLocalizedGallery, type GalleryItem } from "@/data/gallery";
import type { Locale } from "@/lib/i18n/config";

function readLocalizedText(
  field: unknown,
  locale: Locale,
  fallback = ""
): string {
  if (typeof field === "string") return field;
  if (field && typeof field === "object") {
    const rec = field as Record<string, unknown>;
    const val = rec[locale] ?? rec.en;
    if (typeof val === "string") return val;
  }
  return fallback;
}

/**
 * Loads live gallery photos from Cloud Firestore (`gallery` collection) and
 * merges them with the curated local `data/gallery.ts` collection so adding
 * new photos in /admin appends them to the public gallery instead of hiding
 * the built-in photos. Supports hiding/overriding any built-in photo by ID
 * via `{ active: false }` or custom fields in Firestore.
 */
export async function getGalleryItems(
  locale: Locale = "en"
): Promise<GalleryItem[]> {
  const builtIn = getLocalizedGallery(locale);
  const db = getAdminDb();
  if (!db) {
    return builtIn;
  }

  try {
    const snap = await db.collection("gallery").get();
    if (snap.empty) {
      return builtIn;
    }

    const hiddenIds = new Set<string>();
    const overrideById = new Map<string, GalleryItem>();
    const customEntries: {
      order: number;
      createdAt: string;
      item: GalleryItem;
    }[] = [];

    const builtInIds = new Set(builtIn.map((b) => b.id));

    for (const doc of snap.docs) {
      const data = doc.data();
      const isActive = data.active !== false;

      if (!isActive) {
        hiddenIds.add(doc.id);
        continue;
      }

      const matchedBuiltIn = builtIn.find((b) => b.id === doc.id);
      const image = String(data.image || matchedBuiltIn?.image || "");
      if (!image) continue;

      const rawCategory = String(
        data.category || matchedBuiltIn?.category || "atlas-hiking"
      );
      const category: ExperienceCategorySlug = isValidCategorySlug(rawCategory)
        ? rawCategory
        : "atlas-hiking";

      const orientation =
        data.orientation === "portrait" || data.orientation === "landscape"
          ? data.orientation
          : matchedBuiltIn?.orientation || "landscape";

      const item: GalleryItem = {
        id: doc.id,
        image,
        category,
        location: readLocalizedText(
          data.location,
          locale,
          matchedBuiltIn?.location || "Morocco"
        ),
        orientation,
        title: readLocalizedText(
          data.title,
          locale,
          matchedBuiltIn?.title || "Morocco Moments"
        ),
        description: readLocalizedText(
          data.description,
          locale,
          matchedBuiltIn?.description || ""
        ),
        excursionSlug: data.excursionSlug
          ? String(data.excursionSlug)
          : matchedBuiltIn?.excursionSlug,
      };

      if (builtInIds.has(doc.id)) {
        overrideById.set(doc.id, item);
      } else {
        customEntries.push({
          order: typeof data.order === "number" ? data.order : 10,
          createdAt: String(data.createdAt || ""),
          item,
        });
      }
    }

    // Sort newly added custom admin photos first (by order asc, then newest first)
    customEntries.sort((a, b) => {
      if (a.order !== b.order) return a.order - b.order;
      return b.createdAt.localeCompare(a.createdAt);
    });

    const mergedBuiltIn = builtIn
      .filter((b) => !hiddenIds.has(b.id))
      .map((b) => overrideById.get(b.id) || b);

    return [...customEntries.map((e) => e.item), ...mergedBuiltIn];
  } catch (error) {
    console.warn("[galleryRepo] Firestore fallback triggered:", error);
    return builtIn;
  }
}
