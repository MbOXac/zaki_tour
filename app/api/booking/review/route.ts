import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import {
  BOOKING_COOKIE_NAME,
  findBookingRecordByCode,
  verifyBookingSessionToken,
} from "@/lib/bookingSession";
import { getAdminDb } from "@/lib/firebaseAdmin";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      code?: string;
      rating?: number;
      country?: string;
      quote?: string;
    };

    const code = String(body.code || "").trim().toUpperCase();
    const quote = String(body.quote || "").trim();
    const country = String(body.country || "").trim();
    const rating = Math.min(5, Math.max(1, Math.round(Number(body.rating || 5))));

    if (!code || quote.length < 10) {
      return NextResponse.json(
        { error: "Please share at least a short sentence about your trip." },
        { status: 400 }
      );
    }

    const cookieStore = await cookies();
    const token = cookieStore.get(BOOKING_COOKIE_NAME)?.value;
    if (!verifyBookingSessionToken(token, code)) {
      return NextResponse.json(
        { error: "Please unlock your booking portal before submitting a review." },
        { status: 401 }
      );
    }

    const record = await findBookingRecordByCode(code);
    const author = record?.travelerName || "Verified Guest";
    const tourTaken = record?.excursionTitle || "Morocco Private Tour";

    const reviewDoc = {
      author,
      country: country || "International Traveler",
      tourTaken,
      rating,
      quote: quote.slice(0, 1200),
      dateLabel: new Date().toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      }),
      verifiedBookingCode: code,
      published: false, // Queued for 1-click approval in /admin -> Guest Reviews
      createdAt: new Date().toISOString(),
    };

    const db = getAdminDb();
    let persisted = false;
    if (db) {
      await db.collection("testimonials").doc(`review-${code}`).set(reviewDoc, {
        merge: true,
      });
      persisted = true;
    }

    return NextResponse.json({ ok: true, persisted }, { status: 201 });
  } catch (error) {
    console.error("[api/booking/review] POST error:", error);
    return NextResponse.json(
      { error: "Could not save your review right now." },
      { status: 500 }
    );
  }
}
