import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { requireAdmin, requireDb } from "@/lib/adminAuth";
import { locales } from "@/lib/i18n/config";

function revalidateReviews() {
  for (const loc of locales) {
    revalidatePath(`/${loc}`);
    revalidatePath(`/${loc}/our-story`);
  }
}

export async function GET(request: NextRequest) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const db = requireDb();
  if (!db) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  try {
    const snap = await db
      .collection("testimonials")
      .orderBy("createdAt", "desc")
      .get();
    const items = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    return NextResponse.json({ items });
  } catch (error) {
    console.error("[api/admin/testimonials] GET error:", error);
    return NextResponse.json(
      { error: "Failed to load testimonials." },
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
    const author = String(body.author || "").trim();
    const quote = String(body.quote || "").trim();

    if (!author || !quote) {
      return NextResponse.json(
        { error: "Guest name and review text are required." },
        { status: 400 }
      );
    }

    const record = {
      author,
      country: String(body.country || "").trim(),
      tourTaken: String(body.tourTaken || "Morocco Tour").trim(),
      rating: Math.min(5, Math.max(1, Number(body.rating || 5))),
      quote,
      dateLabel: String(
        body.dateLabel ||
          new Date().toLocaleDateString("en-US", {
            month: "long",
            year: "numeric",
          })
      ),
      published: body.published !== false,
      createdAt: new Date().toISOString(),
    };

    const ref = await db.collection("testimonials").add(record);
    revalidateReviews();
    return NextResponse.json({ ok: true, item: { id: ref.id, ...record } }, { status: 201 });
  } catch (error) {
    console.error("[api/admin/testimonials] POST error:", error);
    return NextResponse.json(
      { error: "Failed to save testimonial." },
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
    const body = (await request.json()) as { id?: string; published?: boolean };
    if (!body.id) {
      return NextResponse.json({ error: "Missing ID." }, { status: 400 });
    }
    await db
      .collection("testimonials")
      .doc(body.id)
      .set({ published: Boolean(body.published) }, { merge: true });
    revalidateReviews();
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[api/admin/testimonials] PATCH error:", error);
    return NextResponse.json(
      { error: "Failed to update testimonial." },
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
    return NextResponse.json({ error: "Missing ID." }, { status: 400 });
  }

  try {
    await db.collection("testimonials").doc(id).delete();
    revalidateReviews();
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[api/admin/testimonials] DELETE error:", error);
    return NextResponse.json(
      { error: "Failed to delete testimonial." },
      { status: 500 }
    );
  }
}
