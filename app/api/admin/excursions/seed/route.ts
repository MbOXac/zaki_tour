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
    const existingIds = new Set(existingSnap.docs.map((d) => d.id));

    let importedCount = 0;
    const batch = db.batch();
    const now = new Date().toISOString();

    for (const doc of seedDocs) {
      if (!existingIds.has(doc.slug)) {
        const ref = db.collection("excursions").doc(doc.slug);
        batch.set(ref, {
          ...doc,
          createdAt: now,
          updatedAt: now,
        });
        importedCount += 1;
      }
    }

    if (importedCount > 0) {
      await batch.commit();
      revalidatePath("/", "layout");
    }

    return NextResponse.json({
      ok: true,
      importedCount,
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
