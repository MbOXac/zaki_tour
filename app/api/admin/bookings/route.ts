import { NextRequest, NextResponse } from "next/server";
import { requireAdmin, requireDb } from "@/lib/adminAuth";

const VALID_STATUSES = new Set([
  "confirmed",
  "in_progress",
  "completed",
  "cancelled",
]);

function generateTripCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "ZT-";
  for (let i = 0; i < 6; i += 1) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

function generatePin(): string {
  return String(Math.floor(1000 + Math.random() * 9000));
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
      .collection("bookings")
      .orderBy("createdAt", "desc")
      .limit(200)
      .get();

    const items = snap.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    return NextResponse.json({ items });
  } catch (error) {
    console.error("[api/admin/bookings] GET error:", error);
    return NextResponse.json(
      { error: "Failed to load bookings." },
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
    const travelerName = String(body.travelerName || "").trim();
    const excursionTitle = String(body.excursionTitle || "").trim();

    if (!travelerName || !excursionTitle) {
      return NextResponse.json(
        { error: "Traveler name and excursion title are required." },
        { status: 400 }
      );
    }

    const code = String(body.code || generateTripCode()).trim();
    const record = {
      code,
      pin: String(body.pin || generatePin()),
      travelerName,
      email: String(body.email || "").trim(),
      phone: String(body.phone || "").trim(),
      excursionTitle,
      category: String(body.category || "Multi-Day Tours & Private Trips").trim(),
      startDate: String(body.startDate || "").trim(),
      endDate: String(body.endDate || "").trim(),
      travelers: Math.max(1, Number(body.travelers || 2)),
      assignedGuide: String(body.assignedGuide || "").trim(),
      totalEur: Math.max(0, Number(body.totalEur || 0)),
      depositEur: Math.max(0, Number(body.depositEur || 0)),
      spentEur: Math.max(0, Number(body.spentEur || 0)),
      status: VALID_STATUSES.has(String(body.status))
        ? String(body.status)
        : "confirmed",
      notes: String(body.notes || "").trim(),
      sourceInquiryId: body.sourceInquiryId ? String(body.sourceInquiryId) : null,
      createdAt: new Date().toISOString(),
      createdBy: auth.user.email || auth.user.uid,
    };

    await db.collection("bookings").doc(code).set(record);

    if (record.sourceInquiryId) {
      await db
        .collection("inquiries")
        .doc(record.sourceInquiryId)
        .set({ status: "confirmed", bookingCode: code }, { merge: true });
    }

    return NextResponse.json({ ok: true, item: { id: code, ...record } }, { status: 201 });
  } catch (error) {
    console.error("[api/admin/bookings] POST error:", error);
    return NextResponse.json(
      { error: "Failed to create booking." },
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
      return NextResponse.json({ error: "Missing booking ID." }, { status: 400 });
    }

    const update: Record<string, unknown> = {
      updatedAt: new Date().toISOString(),
      updatedBy: auth.user.email || auth.user.uid,
    };

    const stringFields = [
      "travelerName",
      "email",
      "phone",
      "excursionTitle",
      "category",
      "startDate",
      "endDate",
      "assignedGuide",
      "notes",
    ];
    for (const key of stringFields) {
      if (typeof body[key] === "string") {
        update[key] = (body[key] as string).trim();
      }
    }

    if (typeof body.status === "string" && VALID_STATUSES.has(body.status)) {
      update.status = body.status;
    }
    if (body.travelers !== undefined) {
      update.travelers = Math.max(1, Number(body.travelers));
    }
    if (body.totalEur !== undefined) {
      update.totalEur = Math.max(0, Number(body.totalEur));
    }
    if (body.depositEur !== undefined) {
      update.depositEur = Math.max(0, Number(body.depositEur));
    }

    await db.collection("bookings").doc(id).set(update, { merge: true });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[api/admin/bookings] PATCH error:", error);
    return NextResponse.json(
      { error: "Failed to update booking." },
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
    return NextResponse.json({ error: "Missing booking ID." }, { status: 400 });
  }

  try {
    await db.collection("bookings").doc(id).delete();
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[api/admin/bookings] DELETE error:", error);
    return NextResponse.json(
      { error: "Failed to delete booking." },
      { status: 500 }
    );
  }
}
