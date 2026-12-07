import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { getSeedExcursionDocs } from "@/data/excursions";
import { requireAdmin, requireDb } from "@/lib/adminAuth";

/**
 * Imports the built-in starter excursions into Firestore without overwriting
 * any excursions that already exist, so all public website tours can be edited,
 * hidden, priced, or deleted directly from /admin.
 */
export async function POST(request: NextRequest) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const db = requireDb();
  if (!db) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  try {
    const seedDocs = getSeedExcursionDocs();
    const existingSnap = await db.collection("excursions").get();
    const existingMap = new Map(
      existingSnap.docs.map((d) => [d.id, d.data()])
    );

    const legacyPlaceholderImages = new Set([
      "/images/hero-atlas-sahara.jpg",
      "/images/atlas-hiking.jpg",
      "/images/zaki-story.jpg",
      "/images/desert-adventures.jpg",
      "/images/amazigh-culture.jpg",
      "/images/multiday-tours.jpg",
    ]);

    const legacyPlaceholderPrices: Record<string, number> = {
      "ait-bougmez-happy-valley-trek": 145,
      "imlil-high-atlas-valleys-trek": 65,
      "agafay-stone-desert-sunset-dinner": 75,
      "merzouga-erg-chebbi-luxury-camp": 340,
      "amazigh-village-immersion-cooking": 70,
      "marrakech-kasbahs-dades-sahara-4-days": 490,
      "grand-morocco-private-expedition-8-days": 1150,
      "marrakech-high-atlas-8-day-mountain-biking": 1050,
      "mgoun-7-day-trek": 690,
      "ait-bougmez-valley-discovery": 540,
      "draa-valley-dunes-oasis": 640,
      "essaouira-atlantic-coast-ramparts-trek": 334,
    };

    let importedCount = 0;
    let updatedImagesCount = 0;
    const batch = db.batch();
    const now = new Date().toISOString();

    for (const doc of seedDocs) {
      const existing = existingMap.get(doc.slug);
      const ref = db.collection("excursions").doc(doc.slug);
      if (!existing) {
        batch.set(ref, {
          ...doc,
          createdAt: now,
          updatedAt: now,
        });
        importedCount += 1;
      } else {
        const patch: Record<string, unknown> = {};
        if (
          typeof existing.image === "string" &&
          legacyPlaceholderImages.has(existing.image)
        ) {
          patch.image = doc.image;
        }
        if (
          legacyPlaceholderPrices[doc.slug] !== undefined &&
          Number(existing.priceEur) === legacyPlaceholderPrices[doc.slug] &&
          doc.priceEur !== legacyPlaceholderPrices[doc.slug]
        ) {
          patch.priceEur = doc.priceEur;
        }
        if (
          "galleryImages" in doc &&
          Array.isArray(doc.galleryImages) &&
          doc.galleryImages.length > 0 &&
          (!Array.isArray(existing.galleryImages) ||
            existing.galleryImages.length === 0)
        ) {
          patch.galleryImages = doc.galleryImages;
        }
        if (
          "overnightStyle" in doc &&
          doc.overnightStyle &&
          !existing.overnightStyle
        ) {
          patch.overnightStyle = doc.overnightStyle;
        }
        if (
          "goodToKnow" in doc &&
          doc.goodToKnow &&
          !existing.goodToKnow
        ) {
          patch.goodToKnow = doc.goodToKnow;
        }
        if (Object.keys(patch).length > 0) {
          patch.updatedAt = now;
          batch.set(ref, patch, { merge: true });
          updatedImagesCount += 1;
        }
      }
    }

    if (importedCount > 0 || updatedImagesCount > 0) {
      await batch.commit();
      revalidatePath("/", "layout");
    }

    return NextResponse.json({
      ok: true,
      importedCount,
      updatedImagesCount,
      totalSeedDocs: seedDocs.length,
    });
  } catch (error) {
    console.error("[api/admin/excursions/seed] Error:", error);
    return NextResponse.json(
      { error: "Failed to import starter excursions." },
      { status: 500 }
    );
  }
}
