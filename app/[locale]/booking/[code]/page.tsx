import type { Metadata } from "next";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { getDictionary, isValidLocale, type Locale } from "@/lib/i18n";
import { isFirebaseAdminConfigured } from "@/lib/firebaseAdmin";
import {
  BOOKING_COOKIE_NAME,
  buildPortalBookingData,
  findBookingRecordByCode,
  verifyBookingSessionToken,
  type PortalBookingData,
} from "@/lib/bookingSession";
import BookingPortalClient from "@/components/BookingPortalClient";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; code: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, code } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);

  return {
    title: `${code.toUpperCase()} — ${dict.bookingPortal.metaTitle}`,
    robots: { index: false, follow: false },
  };
}

export default async function BookingPortalPage({
  params,
}: {
  params: Promise<{ locale: string; code: string }>;
}) {
  const { locale: rawLocale, code } = await params;
  if (!isValidLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dict = getDictionary(locale);

  const normalizedCode = decodeURIComponent(code).trim().toUpperCase();
  const cookieStore = await cookies();
  const token = cookieStore.get(BOOKING_COOKIE_NAME)?.value;

  let initialBooking: PortalBookingData | null = null;
  if (verifyBookingSessionToken(token, normalizedCode)) {
    const record = await findBookingRecordByCode(normalizedCode);
    if (record) {
      initialBooking = await buildPortalBookingData(record, locale);
    }
  }

  return (
    <BookingPortalClient
      code={normalizedCode}
      locale={locale}
      dict={dict}
      initialBooking={initialBooking}
      isDemoEnvironment={!isFirebaseAdminConfigured()}
    />
  );
}
