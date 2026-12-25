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
    const snap = await db.collection("team").orderBy("createdAt", "desc").get();
    const items = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    return NextResponse.json({ items });
  } catch (error) {
    console.error("[api/admin/team] GET error:", error);
    return NextResponse.json(
      { error: "Failed to load guides and drivers." },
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
    const name = String(body.name || "").trim();
    if (!name) {
      return NextResponse.json({ error: "Name is required." }, { status: 400 });
    }

    const photo = String(body.photo || "").trim();
    const record = {
      name,
      role: String(body.role || "Mountain Guide").trim(),
      phone: String(body.phone || "").trim(),
      languages: String(body.languages || "EN, FR, Amazigh").trim(),
      dailyRateEur: Math.max(0, Number(body.dailyRateEur || 0)),
      region: String(body.region || "Aït Bougmez / High Atlas").trim(),
      ...(photo ? { photo } : {}),
      active: true,
      createdAt: new Date().toISOString(),
    };

    const ref = await db.collection("team").add(record);
    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true, item: { id: ref.id, ...record } }, { status: 201 });
  } catch (error) {
    console.error("[api/admin/team] POST error:", error);
    return NextResponse.json(
      { error: "Failed to add team member." },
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
      return NextResponse.json({ error: "Missing team member ID." }, { status: 400 });
    }

    const name = String(body.name || "").trim();
    if (!name) {
      return NextResponse.json({ error: "Name is required." }, { status: 400 });
    }

    const updates: Record<string, unknown> = {
      name,
      role: String(body.role || "Mountain Guide").trim(),
      phone: String(body.phone || "").trim(),
      languages: String(body.languages || "EN, FR, Amazigh").trim(),
      dailyRateEur: Math.max(0, Number(body.dailyRateEur || 0)),
      region: String(body.region || "Aït Bougmez / High Atlas").trim(),
      photo: String(body.photo || "").trim(),
      updatedAt: new Date().toISOString(),
    };

    if (typeof body.active === "boolean") {
      updates.active = body.active;
    }

    await db.collection("team").doc(id).set(updates, { merge: true });
    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true, item: { id, ...updates } });
  } catch (error) {
    console.error("[api/admin/team] PATCH error:", error);
    return NextResponse.json(
      { error: "Failed to update team member." },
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
    await db.collection("team").doc(id).delete();
    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[api/admin/team] DELETE error:", error);
    return NextResponse.json(
      { error: "Failed to remove team member." },
      { status: 500 }
    );
  }
}
