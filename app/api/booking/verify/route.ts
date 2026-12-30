import { NextRequest, NextResponse } from "next/server";
import { isValidLocale, type Locale } from "@/lib/i18n/config";
import {
  BOOKING_COOKIE_NAME,
  buildPortalBookingData,
  clearPinAttempts,
  createBookingSessionToken,
  findBookingRecordByCode,
  isPinRateLimited,
  recordFailedPinAttempt,
  verifyPinMatch,
} from "@/lib/bookingSession";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      code?: string;
      pin?: string;
      locale?: string;
    };

    const code = String(body.code || "").trim().toUpperCase();
    const pin = String(body.pin || "").trim();
    const locale: Locale =
      body.locale && isValidLocale(body.locale) ? body.locale : "en";

    if (!code || !pin) {
      return NextResponse.json(
        { error: "Booking code and PIN are required." },
        { status: 400 }
      );
    }

    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "local";

    if (await isPinRateLimited(ip, code)) {
      return NextResponse.json(
        { error: "RATE_LIMITED" },
        { status: 429 }
      );
    }

    const record = await findBookingRecordByCode(code);
    if (!record || !record.pin || !verifyPinMatch(pin, record.pin)) {
      await recordFailedPinAttempt(ip, code);
      return NextResponse.json(
        { error: "INVALID_PIN" },
        { status: 401 }
      );
    }

    await clearPinAttempts(ip, code);
    const portalData = await buildPortalBookingData(record, locale);
    const sessionToken = createBookingSessionToken(record.code);

    const response = NextResponse.json({
      ok: true,
      booking: portalData,
    });

    response.cookies.set({
      name: BOOKING_COOKIE_NAME,
      value: sessionToken,
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 6 * 60 * 60, // 6 hours
    });

    return response;
  } catch (error) {
    console.error("[api/booking/verify] POST error:", error);
    return NextResponse.json(
      { error: "Unable to verify booking right now." },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set({
    name: BOOKING_COOKIE_NAME,
    value: "",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return response;
}
