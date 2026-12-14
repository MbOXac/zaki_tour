import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  findBookingRecordByCode,
  verifyPinMatch,
} from "@/lib/bookingSession";
import { getAdminDb } from "@/lib/firebaseAdmin";

const RATE_WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS_PER_WINDOW = 6;
const ipHits = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = ipHits.get(ip);
  if (!entry || now > entry.resetAt) {
    ipHits.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  if (entry.count >= MAX_ATTEMPTS_PER_WINDOW) {
    return true;
  }
  entry.count += 1;
  return false;
}

function safeEqualStrings(aRaw: string, bRaw: string): boolean {
  const a = Buffer.from(aRaw.trim().toLowerCase());
  const b = Buffer.from(bRaw.trim().toLowerCase());
  if (a.length === 0 || a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "local";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many attempts. Please wait 15 minutes before trying again." },
        { status: 429 }
      );
    }

    const body = (await request.json()) as Record<string, unknown>;

    // Silent honeypot trap for automated bots
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true, persisted: false }, { status: 201 });
    }

    const bookingCode = String(body.bookingCode || "")
      .trim()
      .toUpperCase()
      .slice(0, 24);
    const verification = String(body.verification || "")
      .trim()
      .slice(0, 120);
    const displayName = String(body.author || "").trim().slice(0, 80);
    const country = String(body.country || "").trim().slice(0, 60);
    const selectedTour = String(body.tourTaken || "").trim().slice(0, 140);
    const quote = String(body.quote || "").trim().slice(0, 1200);
    const rawRating = Number(body.rating ?? 5);
    const rating = Number.isFinite(rawRating)
      ? Math.min(5, Math.max(1, Math.round(rawRating)))
      : 5;

    if (!bookingCode || !verification) {
      return NextResponse.json(
        {
          error:
            "Booking code and registered email (or 4-digit PIN) are required to verify you traveled with Zaki Tours.",
        },
        { status: 400 }
      );
    }

    if (quote.length < 15) {
      return NextResponse.json(
        { error: "Please write at least a short sentence about your experience." },
        { status: 400 }
      );
    }

    const db = getAdminDb();
    if (!db) {
      return NextResponse.json(
        { error: "Review verification service is temporarily unavailable." },
        { status: 503 }
      );
    }

    // 1. Verify the tourist has a real non-cancelled agency booking
    const record = await findBookingRecordByCode(bookingCode);
    const genericDeniedMsg =
      "Only registered Zaki Tours guests can submit a review. Please check your booking code and registered email (or 4-digit PIN).";

    if (!record || record.isDemo || record.status === "cancelled") {
      return NextResponse.json({ error: genericDeniedMsg }, { status: 403 });
    }

    // 2. Verify second factor: exact registered email OR 4-digit booking PIN
    const emailMatches =
      Boolean(record.email) && safeEqualStrings(verification, record.email || "");
    const pinMatches =
      Boolean(record.pin) && verifyPinMatch(verification, record.pin);

    if (!emailMatches && !pinMatches) {
      return NextResponse.json({ error: genericDeniedMsg }, { status: 403 });
    }

    // 3. Enforce 1 review per booking code to prevent duplicates
    const docRef = db.collection("testimonials").doc(`review-${record.code}`);
    const existing = await docRef.get();
    if (existing.exists) {
      return NextResponse.json(
        {
          error:
            "A review has already been submitted for this booking code. Thank you for sharing your feedback!",
        },
        { status: 409 }
      );
    }

    const reviewDoc = {
      author: displayName.length >= 2 ? displayName : record.travelerName,
      country: country || "International Traveler",
      tourTaken: selectedTour || record.excursionTitle || "Morocco Private Tour",
      rating,
      quote,
      dateLabel: new Date().toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      }),
      verifiedBookingCode: record.code,
      source: "verified-client-web",
      published: false, // Queued for 1-click Publish approval in /admin -> Guest Reviews
      createdAt: new Date().toISOString(),
    };

    await docRef.set(reviewDoc);

    return NextResponse.json(
      {
        ok: true,
        id: docRef.id,
        verifiedBookingCode: record.code,
        tourTaken: reviewDoc.tourTaken,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[api/reviews] POST error:", error);
    return NextResponse.json(
      { error: "Could not verify and submit your review right now." },
      { status: 500 }
    );
  }
}
