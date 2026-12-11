import { NextRequest, NextResponse } from "next/server";
import { findBookingRecordByCode } from "@/lib/bookingSession";
import { getAdminDb } from "@/lib/firebaseAdmin";

const RATE_WINDOW_MS = 15 * 60 * 1000;
const MAX_REVIEWS_PER_WINDOW = 3;
const ipHits = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = ipHits.get(ip);
  if (!entry || now > entry.resetAt) {
    ipHits.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  if (entry.count >= MAX_REVIEWS_PER_WINDOW) {
    return true;
  }
  entry.count += 1;
  return false;
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "local";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many review submissions. Please try again later." },
        { status: 429 }
      );
    }

    const body = (await request.json()) as Record<string, unknown>;

    // Silent honeypot trap for automated spam bots
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true, persisted: false }, { status: 201 });
    }

    const author = String(body.author || "").trim().slice(0, 80);
    const country = String(body.country || "").trim().slice(0, 60);
    const tourTaken = String(body.tourTaken || "Morocco Private Tour")
      .trim()
      .slice(0, 140);
    const quote = String(body.quote || "").trim().slice(0, 1200);
    const rawRating = Number(body.rating ?? 5);
    const rating = Number.isFinite(rawRating)
      ? Math.min(5, Math.max(1, Math.round(rawRating)))
      : 5;
    const rawCode = String(body.bookingCode || "")
      .trim()
      .toUpperCase()
      .slice(0, 24);

    if (author.length < 2) {
      return NextResponse.json(
        { error: "Please enter your name (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (quote.length < 15) {
      return NextResponse.json(
        { error: "Please write at least a short sentence about your experience." },
        { status: 400 }
      );
    }

    // Optional booking-code verification (never leaks whether a code exists)
    let verifiedBookingCode: string | null = null;
    if (rawCode && /^ZAKI-[A-Z0-9]{4,12}$/.test(rawCode)) {
      const matched = await findBookingRecordByCode(rawCode).catch(() => null);
      if (matched) {
        verifiedBookingCode = rawCode;
      }
    }

    const reviewDoc = {
      author,
      country: country || "International Traveler",
      tourTaken: tourTaken || "Morocco Private Tour",
      rating,
      quote,
      dateLabel: new Date().toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      }),
      ...(verifiedBookingCode ? { verifiedBookingCode } : {}),
      source: "public-web",
      published: false, // Queued for 1-click Publish approval in /admin -> Guest Reviews
      createdAt: new Date().toISOString(),
    };

    const db = getAdminDb();
    if (!db) {
      return NextResponse.json(
        { error: "Review service is temporarily unavailable. Please try again shortly." },
        { status: 503 }
      );
    }

    const ref = await db.collection("testimonials").add(reviewDoc);

    return NextResponse.json(
      {
        ok: true,
        id: ref.id,
        verified: Boolean(verifiedBookingCode),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[api/reviews] POST error:", error);
    return NextResponse.json(
      { error: "Could not submit your review right now. Please try again." },
      { status: 500 }
    );
  }
}
