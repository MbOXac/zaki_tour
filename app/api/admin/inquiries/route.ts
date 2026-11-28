import { NextRequest, NextResponse } from "next/server";
import { requireAdmin, requireDb } from "@/lib/adminAuth";

const VALID_STATUSES = new Set(["new", "contacted", "confirmed", "archived"]);

export async function GET(request: NextRequest) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const db = requireDb();
  if (!db) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  try {
    const snap = await db
      .collection("inquiries")
      .orderBy("createdAt", "desc")
      .limit(200)
      .get();

    const items = snap.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    return NextResponse.json({ items });
  } catch (error) {
    console.error("[api/admin/inquiries] GET error:", error);
    return NextResponse.json(
      { error: "Failed to load inquiries." },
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
    const body = (await request.json()) as {
      id?: string;
      status?: string;
      notes?: string;
    };

    if (!body.id) {
      return NextResponse.json({ error: "Missing inquiry ID." }, { status: 400 });
    }

    const update: Record<string, unknown> = {
      updatedAt: new Date().toISOString(),
      updatedBy: auth.user.email || auth.user.uid,
    };

    if (body.status && VALID_STATUSES.has(body.status)) {
      update.status = body.status;
    }
    if (typeof body.notes === "string") {
      update.notes = body.notes.trim();
    }

    await db.collection("inquiries").doc(body.id).set(update, { merge: true });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[api/admin/inquiries] PATCH error:", error);
    return NextResponse.json(
      { error: "Failed to update inquiry." },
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
    return NextResponse.json({ error: "Missing inquiry ID." }, { status: 400 });
  }

  try {
    await db.collection("inquiries").doc(id).delete();
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[api/admin/inquiries] DELETE error:", error);
    return NextResponse.json(
      { error: "Failed to delete inquiry." },
      { status: 500 }
    );
  }
}
