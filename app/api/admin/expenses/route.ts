import { NextRequest, NextResponse } from "next/server";
import { requireAdmin, requireDb } from "@/lib/adminAuth";

async function syncBookingSpent(bookingCode: string) {
  const db = requireDb();
  if (!db || !bookingCode) return;

  const snap = await db
    .collection("expenses")
    .where("bookingCode", "==", bookingCode)
    .get();

  const totalSpent = snap.docs.reduce(
    (sum, doc) => sum + Number(doc.data().amountEur || 0),
    0
  );

  await db
    .collection("bookings")
    .doc(bookingCode)
    .set({ spentEur: totalSpent, updatedAt: new Date().toISOString() }, { merge: true });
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
      .collection("expenses")
      .orderBy("date", "desc")
      .limit(200)
      .get();
    const items = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    return NextResponse.json({ items });
  } catch (error) {
    console.error("[api/admin/expenses] GET error:", error);
    return NextResponse.json(
      { error: "Failed to load expenses." },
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
    const label = String(body.label || "").trim();
    const amountEur = Math.max(0, Number(body.amountEur || 0));

    if (!label || amountEur <= 0) {
      return NextResponse.json(
        { error: "Expense label and positive amount are required." },
        { status: 400 }
      );
    }

    const bookingCode = String(body.bookingCode || "").trim();
    const record = {
      label,
      category: String(body.category || "Transport").trim(),
      amountEur,
      bookingCode: bookingCode || null,
      date: String(body.date || new Date().toISOString().slice(0, 10)),
      notes: String(body.notes || "").trim(),
      createdAt: new Date().toISOString(),
      createdBy: auth.user.email || auth.user.uid,
    };

    const ref = await db.collection("expenses").add(record);

    // Auto-sync linked booking spending (mirroring tankech's chantier expense sync)
    if (bookingCode) {
      await syncBookingSpent(bookingCode);
    }

    return NextResponse.json({ ok: true, item: { id: ref.id, ...record } }, { status: 201 });
  } catch (error) {
    console.error("[api/admin/expenses] POST error:", error);
    return NextResponse.json(
      { error: "Failed to record expense." },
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
    return NextResponse.json({ error: "Missing expense ID." }, { status: 400 });
  }

  try {
    const docRef = db.collection("expenses").doc(id);
    const snap = await docRef.get();
    const bookingCode = snap.exists ? String(snap.data()?.bookingCode || "") : "";
    await docRef.delete();

    if (bookingCode) {
      await syncBookingSpent(bookingCode);
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[api/admin/expenses] DELETE error:", error);
    return NextResponse.json(
      { error: "Failed to delete expense." },
      { status: 500 }
    );
  }
}
