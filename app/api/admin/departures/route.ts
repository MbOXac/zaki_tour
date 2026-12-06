import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { requireAdmin, requireDb } from "@/lib/adminAuth";

export async function GET(request: NextRequest) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const db = requireDb();
  if (!db) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  try {
    const snap = await db.collection("departures").get();
    const items = snap.docs
      .map((doc) => ({ id: doc.id, ...doc.data() }))
      .sort((a, b) =>
        String((a as { startDate?: string }).startDate || "").localeCompare(
          String((b as { startDate?: string }).startDate || "")
        )
      );
    return NextResponse.json({ items });
  } catch (error) {
    console.error("[api/admin/departures] GET error:", error);
    return NextResponse.json(
      { error: "Failed to load scheduled departures." },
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
    const excursionTitle = String(body.excursionTitle || "").trim();
    const startDate = String(body.startDate || "").trim();
    if (!excursionTitle || !startDate) {
      return NextResponse.json(
        { error: "Tour title and start date are required." },
        { status: 400 }
      );
    }

    const maxSpots = Math.max(1, Number(body.maxSpots || 8));
    const spotsLeft = Math.min(maxSpots, Math.max(0, Number(body.spotsLeft ?? maxSpots)));

    const record = {
      excursionSlug: String(body.excursionSlug || "mgoun-7-day-trek").trim(),
      excursionTitle,
      startDate,
      endDate: String(body.endDate || "").trim(),
      priceEur: Math.max(0, Number(body.priceEur || 0)),
      maxSpots,
      spotsLeft,
      guaranteed: Boolean(body.guaranteed),
      active: body.active !== false,
      notes: String(body.notes || "").trim(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const ref = await db.collection("departures").add(record);
    revalidatePath("/", "layout");
    return NextResponse.json(
      { ok: true, item: { id: ref.id, ...record } },
      { status: 201 }
    );
  } catch (error) {
    console.error("[api/admin/departures] POST error:", error);
    return NextResponse.json(
      { error: "Failed to create departure." },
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
      return NextResponse.json({ error: "Missing departure ID." }, { status: 400 });
    }

    const update: Record<string, unknown> = {
      updatedAt: new Date().toISOString(),
    };
    if (body.spotsLeft !== undefined) {
      update.spotsLeft = Math.max(0, Number(body.spotsLeft));
    }
    if (typeof body.guaranteed === "boolean") {
      update.guaranteed = body.guaranteed;
    }
    if (typeof body.active === "boolean") {
      update.active = body.active;
    }

    await db.collection("departures").doc(id).set(update, { merge: true });
    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[api/admin/departures] PATCH error:", error);
    return NextResponse.json(
      { error: "Failed to update departure." },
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
    return NextResponse.json({ error: "Missing departure ID." }, { status: 400 });
  }

  try {
    await db.collection("departures").doc(id).delete();
    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[api/admin/departures] DELETE error:", error);
    return NextResponse.json(
      { error: "Failed to delete departure." },
      { status: 500 }
    );
  }
}
