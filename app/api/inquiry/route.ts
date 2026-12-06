import { NextRequest, NextResponse } from "next/server";
import { getWhatsAppUrl } from "@/data/siteConfig";
import { getAdminDb } from "@/lib/firebaseAdmin";
import { getSiteUrl } from "@/lib/i18n/config";
import { generateCustomTripPdf } from "@/lib/customTripPdf";
import {
  sendInquiryNotification,
  sendTravelerProposalEmail,
  type ContactPreference,
  type CustomTripSpec,
} from "@/lib/mailer";

const RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;
const ipHits = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = ipHits.get(ip);

  if (!entry || now > entry.resetAt) {
    ipHits.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }

  if (entry.count >= MAX_REQUESTS_PER_WINDOW) {
    return true;
  }

  entry.count += 1;
  return false;
}

function generateReference(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let suffix = "";
  for (let i = 0; i < 6; i += 1) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `ZAKI-${suffix}`;
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "local";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          error:
            "Too many requests. Please wait a few minutes or message us directly on WhatsApp.",
        },
        { status: 429 }
      );
    }

    const body = (await request.json()) as Record<string, unknown>;

    // Honeypot field for bot filtering (matching tankech's anti-spam pattern)
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        reference: generateReference(),
        persisted: false,
      });
    }

    const fullName = String(body.fullName || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const category = String(body.category || "Multi-Day Tours & Private Trips").trim();
    const excursionTitle = String(body.excursionTitle || "").trim();
    const preferredDate = String(body.preferredDate || "").trim();
    const travelers = Math.min(50, Math.max(1, Number(body.travelers || 2)));
    const message = String(body.message || "").trim();
    const rawContactPref = String(body.preferredContactMethod || "").trim();
    const preferredContactMethod: ContactPreference | undefined =
      rawContactPref === "email" ||
      rawContactPref === "whatsapp" ||
      rawContactPref === "both"
        ? rawContactPref
        : undefined;

    if (fullName.length < 2) {
      return NextResponse.json(
        { error: "Please enter your full name." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const needsEmail = preferredContactMethod !== "whatsapp";
    if (needsEmail && !emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }
    if (email && !emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const needsPhone =
      preferredContactMethod === "whatsapp" || preferredContactMethod === "both";
    if (needsPhone && phone.replace(/\D/g, "").length < 6) {
      return NextResponse.json(
        { error: "Please enter a valid WhatsApp / phone number." },
        { status: 400 }
      );
    }

    let customTripSpec: CustomTripSpec | undefined;
    if (body.customTripSpec && typeof body.customTripSpec === "object") {
      const raw = body.customTripSpec as Record<string, unknown>;
      const regions = Array.isArray(raw.regions)
        ? raw.regions.map(String).filter(Boolean).slice(0, 10)
        : [];
      if (regions.length > 0) {
        const dietaryNotes = String(raw.dietaryNotes || "").trim();
        const specialNotes = String(raw.specialNotes || "").trim();
        const durationAdvisory = String(raw.durationAdvisory || "").trim();
        const dateFlexibility = String(raw.dateFlexibility || "").trim();
        customTripSpec = {
          startEndHub: String(raw.startEndHub || "Marrakech").trim(),
          regions,
          durationDays: Math.min(30, Math.max(1, Number(raw.durationDays || 4))),
          travelMonth: String(raw.travelMonth || preferredDate || "Flexible").trim(),
          ...(dateFlexibility ? { dateFlexibility } : {}),
          pace: String(raw.pace || "relaxed-valley").trim(),
          accommodation: String(raw.accommodation || "mixed").trim(),
          adults: Math.min(30, Math.max(1, Number(raw.adults || travelers))),
          children: Math.min(20, Math.max(0, Number(raw.children || 0))),
          ...(dietaryNotes ? { dietaryNotes } : {}),
          ...(specialNotes ? { specialNotes } : {}),
          ...(durationAdvisory ? { durationAdvisory } : {}),
          ...(preferredContactMethod ? { preferredContactMethod } : {}),
          estimatedMinEur: Math.max(0, Number(raw.estimatedMinEur || 0)),
          estimatedMaxEur: Math.max(0, Number(raw.estimatedMaxEur || 0)),
        };
      }
    }

    const reference = generateReference();
    const createdAt = new Date().toISOString();
    const inquiryDoc = {
      reference,
      fullName,
      email,
      phone,
      category,
      excursionTitle: excursionTitle || null,
      preferredDate: preferredDate || "Flexible",
      travelers,
      message,
      status: "new",
      source: customTripSpec ? "custom-trip-builder" : "landing-page",
      ...(preferredContactMethod ? { preferredContactMethod } : {}),
      ...(customTripSpec ? { customTripSpec } : {}),
      createdAt,
    };

    let persisted = false;
    const db = getAdminDb();
    if (db) {
      await db.collection("inquiries").doc(reference).set(inquiryDoc);
      persisted = true;
    }

    // Generate branded Custom Trip PDF when customTripSpec is present
    let pdfBuffer: Buffer | undefined;
    let pdfBase64: string | undefined;
    let pdfUrl: string | undefined;
    const pdfFilename = `Zaki-Tours-Custom-Trip-${reference}.pdf`;

    if (customTripSpec) {
      try {
        const pdfBytes = await generateCustomTripPdf({
          reference,
          fullName,
          email,
          phone,
          preferredContactMethod: preferredContactMethod || "both",
          preferredDate,
          message,
          createdAt,
          customTripSpec,
        });
        pdfBuffer = Buffer.from(pdfBytes);
        pdfBase64 = pdfBuffer.toString("base64");
        const origin = request.nextUrl.origin || getSiteUrl();
        if (persisted) {
          pdfUrl = `${origin}/api/custom-trip/pdf?ref=${encodeURIComponent(reference)}`;
        }
      } catch (pdfError) {
        console.warn("[api/inquiry] Custom Trip PDF generation failed:", pdfError);
      }
    }

    let emailed = false;
    let travelerEmailed = false;
    try {
      emailed = await sendInquiryNotification({
        reference,
        fullName,
        email,
        phone,
        category,
        excursionTitle: excursionTitle || undefined,
        travelers,
        preferredDate,
        message,
        preferredContactMethod,
        customTripSpec,
        pdfBuffer,
        pdfFilename,
      });

      if (
        pdfBuffer &&
        email &&
        (preferredContactMethod === "email" || preferredContactMethod === "both")
      ) {
        travelerEmailed = await sendTravelerProposalEmail({
          reference,
          fullName,
          email,
          phone,
          category,
          excursionTitle: excursionTitle || undefined,
          travelers,
          preferredDate,
          message,
          preferredContactMethod,
          customTripSpec,
          pdfBuffer,
          pdfFilename,
          pdfUrl,
        });
      }
    } catch (mailError) {
      console.warn("[api/inquiry] Email notification skipped:", mailError);
    }

    const whatsappMessage = customTripSpec
      ? [
          `Salam Zaki Tours! Custom Trip Ref ${reference} — ${fullName}.`,
          `Hub: ${customTripSpec.startEndHub || "Marrakech"}`,
          `Zones: ${customTripSpec.regions.join(", ")}`,
          `Duration: ${customTripSpec.durationDays} days`,
          `Timing: ${preferredDate || customTripSpec.travelMonth || "Flexible"}`,
          `Pace: ${customTripSpec.pace}`,
          `Stay: ${customTripSpec.accommodation}`,
          `Group: ${customTripSpec.adults} adults${
            customTripSpec.children > 0
              ? `, ${customTripSpec.children} children`
              : ""
          }`,
          customTripSpec.dietaryNotes
            ? `Dietary: ${customTripSpec.dietaryNotes}`
            : "",
          `Preliminary Est: €${Math.round(
            customTripSpec.estimatedMinEur
          )}–€${Math.round(customTripSpec.estimatedMaxEur)} EUR`,
          pdfUrl ? `PDF Proposal: ${pdfUrl}` : "",
        ]
          .filter(Boolean)
          .join(" | ")
      : `Salam Zaki Tours! My inquiry ref is ${reference}. Name: ${fullName}, Interest: ${
          excursionTitle || category
        }, Travelers: ${travelers}, Date: ${preferredDate || "Flexible"}.`;

    const whatsappUrl = getWhatsAppUrl(whatsappMessage);

    return NextResponse.json(
      {
        ok: true,
        reference,
        persisted,
        emailed,
        travelerEmailed,
        preferredContactMethod: preferredContactMethod || "both",
        pdfUrl: pdfUrl || null,
        pdfFilename: pdfBuffer ? pdfFilename : null,
        pdfBase64: pdfBase64 || null,
        whatsappUrl,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[api/inquiry] Unexpected error:", error);
    return NextResponse.json(
      { error: "Could not process your request right now. Please try again." },
      { status: 500 }
    );
  }
}
