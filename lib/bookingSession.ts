import crypto from "node:crypto";
import { getAdminDb } from "@/lib/firebaseAdmin";
import { getExcursions } from "@/lib/excursionsRepo";
import { getDefaultGearChecklist } from "@/lib/readiness";
import { normalizeMoroccanPhone, siteConfig } from "@/data/siteConfig";
import { demoBookings, demoTeam } from "@/components/admin/demoData";
import type { Locale } from "@/lib/i18n/config";
import type { ExcursionItineraryStep } from "@/data/excursions";
import type { BookingStatus } from "@/components/admin/AdminTypes";

export const BOOKING_COOKIE_NAME = "zaki_booking_session";
const SESSION_TTL_SECONDS = 6 * 60 * 60; // 6 hours

// Simple in-memory brute-force rate limiter (8 attempts / 15 min per IP + code)
const PIN_WINDOW_MS = 15 * 60 * 1000;
const MAX_PIN_ATTEMPTS = 8;
const pinAttempts = new Map<string, { count: number; resetAt: number }>();

export function isPinRateLimited(ip: string, code: string): boolean {
  const key = `${ip}:${code.toUpperCase()}`;
  const now = Date.now();
  const entry = pinAttempts.get(key);
  if (!entry || now > entry.resetAt) {
    return false;
  }
  return entry.count >= MAX_PIN_ATTEMPTS;
}

export function recordFailedPinAttempt(ip: string, code: string): void {
  const key = `${ip}:${code.toUpperCase()}`;
  const now = Date.now();
  const entry = pinAttempts.get(key);
  if (!entry || now > entry.resetAt) {
    pinAttempts.set(key, { count: 1, resetAt: now + PIN_WINDOW_MS });
  } else {
    entry.count += 1;
  }
}

export function clearPinAttempts(ip: string, code: string): void {
  pinAttempts.delete(`${ip}:${code.toUpperCase()}`);
}

function getSigningSecret(): string {
  const envSecret =
    process.env.BOOKING_PORTAL_SECRET ||
    process.env.FIREBASE_PRIVATE_KEY ||
    process.env.CLOUDINARY_API_SECRET ||
    "zaki-tours-dev-booking-portal-secret";
  return crypto.createHash("sha256").update(envSecret).digest("hex");
}

export function createBookingSessionToken(code: string): string {
  const normalizedCode = code.trim().toUpperCase();
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const payload = `${normalizedCode}.${exp}`;
  const sig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(payload)
    .digest("hex");
  return `${payload}.${sig}`;
}

export function verifyBookingSessionToken(
  token: string | undefined,
  expectedCode: string
): boolean {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;

  const [code, expRaw, sig] = parts;
  if (code !== expectedCode.trim().toUpperCase()) return false;

  const exp = Number(expRaw);
  if (!Number.isFinite(exp) || Math.floor(Date.now() / 1000) > exp) {
    return false;
  }

  const expectedSig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(`${code}.${expRaw}`)
    .digest("hex");

  try {
    const a = Buffer.from(sig, "hex");
    const b = Buffer.from(expectedSig, "hex");
    if (a.length !== b.length) return false;
    return crypto.timingSafeEqual(a, b);
  } catch {
    return false;
  }
}

export function verifyPinMatch(inputPin: string, storedPin: string): boolean {
  const a = Buffer.from(inputPin.trim());
  const b = Buffer.from(storedPin.trim());
  if (a.length === 0 || a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export interface PortalGuideInfo {
  name: string;
  role: string;
  languages: string;
  region: string;
  photo?: string;
  bio?: string;
  whatsappUrl: string;
  phoneDisplay: string;
}

export interface PortalBookingData {
  code: string;
  travelerName: string;
  email?: string;
  phone?: string;
  excursionTitle: string;
  category: string;
  startDate: string;
  endDate?: string;
  travelers: number;
  totalEur: number;
  depositEur: number;
  balanceDueEur: number;
  status: BookingStatus;
  notes?: string;
  guide: PortalGuideInfo | null;
  itinerary: ExcursionItineraryStep[];
  packingList: string[];
  isDemo: boolean;
}

interface RawBookingRecord {
  code: string;
  pin: string;
  travelerName: string;
  email?: string;
  phone?: string;
  excursionTitle: string;
  category: string;
  startDate: string;
  endDate?: string;
  travelers: number;
  assignedGuide?: string;
  totalEur: number;
  depositEur: number;
  status: BookingStatus;
  notes?: string;
  isDemo: boolean;
}

export async function findBookingRecordByCode(
  rawCode: string
): Promise<RawBookingRecord | null> {
  const code = rawCode.trim().toUpperCase();
  if (!code) return null;

  const db = getAdminDb();
  if (db) {
    try {
      const directDoc = await db.collection("bookings").doc(code).get();
      let data: Record<string, unknown> | undefined;
      if (directDoc.exists) {
        data = directDoc.data();
      } else {
        const snap = await db
          .collection("bookings")
          .where("code", "==", code)
          .limit(1)
          .get();
        if (!snap.empty) {
          data = snap.docs[0].data();
        }
      }

      if (data) {
        return {
          code: String(data.code || code).toUpperCase(),
          pin: String(data.pin || ""),
          travelerName: String(data.travelerName || "Traveler"),
          email: data.email ? String(data.email) : undefined,
          phone: data.phone ? String(data.phone) : undefined,
          excursionTitle: String(data.excursionTitle || "Morocco Private Trip"),
          category: String(data.category || "Multi-Day Tours & Private Trips"),
          startDate: String(data.startDate || ""),
          endDate: data.endDate ? String(data.endDate) : undefined,
          travelers: Math.max(1, Number(data.travelers || 2)),
          assignedGuide: data.assignedGuide
            ? String(data.assignedGuide)
            : undefined,
          totalEur: Math.max(0, Number(data.totalEur || 0)),
          depositEur: Math.max(0, Number(data.depositEur || 0)),
          status: (data.status as BookingStatus) || "confirmed",
          notes: data.notes ? String(data.notes) : undefined,
          isDemo: false,
        };
      }
      return null;
    } catch (error) {
      console.warn("[bookingSession] Firestore lookup error:", error);
    }
  }

  // Fallback to Demo Mode bookings when Firestore is unconfigured
  const demo = demoBookings.find((b) => b.code.toUpperCase() === code);
  if (!demo) return null;

  return {
    code: demo.code.toUpperCase(),
    pin: demo.pin || "0000",
    travelerName: demo.travelerName,
    email: demo.email,
    phone: demo.phone,
    excursionTitle: demo.excursionTitle,
    category: demo.category,
    startDate: demo.startDate,
    endDate: demo.endDate,
    travelers: demo.travelers,
    assignedGuide: demo.assignedGuide,
    totalEur: demo.totalEur,
    depositEur: demo.depositEur,
    status: demo.status,
    notes: demo.notes,
    isDemo: true,
  };
}

async function resolveGuideInfo(
  guideName: string | undefined,
  bookingCode: string,
  travelerName: string,
  isDemo: boolean
): Promise<PortalGuideInfo | null> {
  if (!guideName || !guideName.trim()) return null;

  const targetLower = guideName.trim().toLowerCase();
  const buildGuideWhatsApp = (rawPhone: string) => {
    const phone = normalizeMoroccanPhone(rawPhone || siteConfig.whatsappRaw);
    const msg = `Salam ${guideName}! This is ${travelerName} (Booking ${bookingCode}). Reaching out ahead of our trip with Zaki Tours.`;
    return `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
  };

  if (!isDemo) {
    const db = getAdminDb();
    if (db) {
      try {
        const snap = await db.collection("team").get();
        const matched = snap.docs
          .map((d) => d.data())
          .find((m) => String(m.name || "").trim().toLowerCase() === targetLower);
        if (matched) {
          const phoneDisplay = String(matched.phone || siteConfig.phoneDisplay);
          return {
            name: String(matched.name || guideName),
            role: String(matched.role || "Mountain & Desert Guide"),
            languages: String(matched.languages || "English, French, Amazigh"),
            region: String(matched.region || "Aït Bougmez & High Atlas"),
            photo: matched.photo ? String(matched.photo) : undefined,
            bio: matched.bio ? String(matched.bio) : undefined,
            phoneDisplay,
            whatsappUrl: buildGuideWhatsApp(phoneDisplay),
          };
        }
      } catch (error) {
        console.warn("[bookingSession] Team lookup warning:", error);
      }
    }
  }

  const demoMatch = demoTeam.find(
    (m) => m.name.trim().toLowerCase() === targetLower
  );
  if (demoMatch) {
    return {
      name: demoMatch.name,
      role: demoMatch.role,
      languages: demoMatch.languages,
      region: demoMatch.region,
      phoneDisplay: demoMatch.phone,
      whatsappUrl: buildGuideWhatsApp(demoMatch.phone),
    };
  }

  return {
    name: guideName,
    role: "Certified Local Guide",
    languages: "English, French, Amazigh, Arabic",
    region: "Aït Bougmez & High Atlas",
    phoneDisplay: siteConfig.phoneDisplay,
    whatsappUrl: buildGuideWhatsApp(siteConfig.whatsappRaw),
  };
}

function inferCategorySlug(categoryLabel: string): string {
  const lower = categoryLabel.toLowerCase();
  if (lower.includes("desert") || lower.includes("sahara") || lower.includes("agafay")) {
    return "desert-adventures";
  }
  if (lower.includes("culture") || lower.includes("amazigh") || lower.includes("village")) {
    return "amazigh-culture";
  }
  if (lower.includes("multi") || lower.includes("private") || lower.includes("circuit")) {
    return "multiday-tours";
  }
  return "atlas-hiking";
}

export async function buildPortalBookingData(
  record: RawBookingRecord,
  locale: Locale
): Promise<PortalBookingData> {
  const [guide, excursions] = await Promise.all([
    resolveGuideInfo(
      record.assignedGuide,
      record.code,
      record.travelerName,
      record.isDemo
    ),
    getExcursions(locale),
  ]);

  const titleLower = record.excursionTitle.toLowerCase();
  const matchedExcursion = excursions.find(
    (ex) =>
      ex.title.toLowerCase() === titleLower ||
      titleLower.includes(ex.title.toLowerCase().slice(0, 18)) ||
      ex.title.toLowerCase().includes(titleLower.slice(0, 18))
  );

  const categorySlug =
    matchedExcursion?.category || inferCategorySlug(record.category);

  const itinerary: ExcursionItineraryStep[] =
    matchedExcursion?.itinerary && matchedExcursion.itinerary.length > 0
      ? matchedExcursion.itinerary
      : [
          {
            step: record.startDate || "Day 1",
            title: record.excursionTitle,
            detail:
              record.notes ||
              "Private guided departure arranged by our Aït Bougmez & Marrakech team. Your guide will confirm exact pickup timing 24 hours before departure.",
          },
        ];

  const packingList =
    matchedExcursion?.gearChecklist && matchedExcursion.gearChecklist.length > 0
      ? matchedExcursion.gearChecklist
      : getDefaultGearChecklist(categorySlug, locale);

  const balanceDueEur = Math.max(0, record.totalEur - record.depositEur);

  return {
    code: record.code,
    travelerName: record.travelerName,
    email: record.email,
    phone: record.phone,
    excursionTitle: record.excursionTitle,
    category: record.category,
    startDate: record.startDate,
    endDate: record.endDate,
    travelers: record.travelers,
    totalEur: record.totalEur,
    depositEur: record.depositEur,
    balanceDueEur,
    status: record.status,
    notes: record.notes,
    guide,
    itinerary,
    packingList,
    isDemo: record.isDemo,
  };
}
