"use client";

import { useEffect, useState, type FormEvent } from "react";
import Image from "next/image";
import {
  Backpack,
  Calendar,
  Check,
  CheckCircle2,
  FileText,
  Globe,
  KeyRound,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Printer,
  Send,
  ShieldCheck,
  Star,
  Users,
  Wallet,
} from "lucide-react";
import { getGmailUrl, getWhatsAppUrl, siteConfig } from "@/data/siteConfig";
import type { Dictionary, Locale } from "@/lib/i18n";
import { getGrowthDict } from "@/lib/i18n/growthFeatures";
import type { PortalBookingData } from "@/lib/bookingSession";
import HeroCinematicLoop from "@/components/HeroCinematicLoop";
import PriceDisplay from "@/components/PriceDisplay";

interface BookingPortalClientProps {
  code: string;
  locale: Locale;
  dict: Dictionary;
  initialBooking: PortalBookingData | null;
  isDemoEnvironment: boolean;
}

function statusPillClasses(status: string): string {
  switch (status) {
    case "confirmed":
      return "border-emerald-300 bg-emerald-50 text-emerald-800";
    case "in_progress":
      return "border-gold bg-gold/20 text-forest";
    case "completed":
      return "border-sky-300 bg-sky-50 text-sky-800";
    case "cancelled":
      return "border-neutral-300 bg-neutral-100 text-neutral-600";
    default:
      return "border-sand bg-sand-soft text-forest";
  }
}

export default function BookingPortalClient({
  code,
  locale,
  dict,
  initialBooking,
  isDemoEnvironment,
}: BookingPortalClientProps) {
  const t = dict.bookingPortal;
  const rt = getGrowthDict(locale).reviews;

  const [booking, setBooking] = useState<PortalBookingData | null>(
    initialBooking
  );
  const [pin, setPin] = useState("");
  const [verifying, setVerifying] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [checkedGear, setCheckedGear] = useState<Record<number, boolean>>({});
  const [reviewRating, setReviewRating] = useState<number>(5);
  const [reviewCountry, setReviewCountry] = useState("");
  const [reviewQuote, setReviewQuote] = useState("");
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [reviewSent, setReviewSent] = useState(false);
  const [reviewError, setReviewError] = useState<string | null>(null);

  const storageKey = `zaki_booking_pack_${code.toUpperCase()}`;

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved) {
        setCheckedGear(JSON.parse(saved) as Record<number, boolean>);
      }
    } catch {
      // Ignore storage restrictions
    }
  }, [storageKey]);

  const togglePackingItem = (idx: number) => {
    setCheckedGear((prev) => {
      const next = { ...prev, [idx]: !prev[idx] };
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        // Ignore storage restrictions
      }
      return next;
    });
  };

  const handleUnlock = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setVerifying(true);

    try {
      const response = await fetch("/api/booking/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, pin, locale }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        booking?: PortalBookingData;
        error?: string;
      };

      if (!response.ok || !data.ok || !data.booking) {
        if (response.status === 429 || data.error === "RATE_LIMITED") {
          throw new Error(t.rateLimitError);
        }
        throw new Error(t.invalidPinError);
      }

      setBooking(data.booking);
      setPin("");
    } catch (err) {
      setError(err instanceof Error ? err.message : t.invalidPinError);
    } finally {
      setVerifying(false);
    }
  };

  const handleLock = async () => {
    try {
      await fetch("/api/booking/verify", { method: "DELETE" });
    } catch {
      // Ignore
    }
    setBooking(null);
  };

  const handleReviewSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!booking) return;
    setReviewError(null);
    setReviewSubmitting(true);
    try {
      const res = await fetch("/api/booking/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: booking.code,
          rating: reviewRating,
          country: reviewCountry,
          quote: reviewQuote,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        throw new Error(data.error || rt.errorFallback);
      }
      setReviewSent(true);
      setReviewQuote("");
    } catch (err) {
      setReviewError(err instanceof Error ? err.message : rt.errorFallback);
    } finally {
      setReviewSubmitting(false);
    }
  };

  // LOCKED STATE: PIN VERIFICATION GATE
  if (!booking) {
    return (
      <section className="relative min-h-[100svh] overflow-hidden bg-forest">
        <HeroCinematicLoop reel="home" overlayVariant="page" />
        <div className="relative z-10 mx-auto max-w-lg px-4 pt-28 pb-16 sm:pt-44 sm:pb-24">
          <div className="overflow-hidden rounded-3xl border border-gold/30 bg-white shadow-2xl shadow-black/30">
          <div className="bg-forest px-5 py-7 text-center text-white sm:px-8 sm:py-8">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-gold">
              <KeyRound className="h-6 w-6" />
            </div>
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold sm:tracking-[0.26em]">
              {t.eyebrow}
            </p>
            <h1 className="mt-2 font-serif text-2xl font-medium sm:text-3xl">
              {t.unlockTitle}
            </h1>
            <p className="mt-2.5 text-xs leading-relaxed text-sand/85">
              {t.unlockSubtitle}
            </p>
          </div>

          <form onSubmit={handleUnlock} className="space-y-5 p-5 sm:p-8">
            <div className="rounded-2xl border border-sand bg-sand-soft/60 px-4 py-3 text-center">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                {t.bookingCodeLabel}
              </p>
              <p className="mt-1 font-mono text-xl font-bold tracking-widest text-forest">
                {code.toUpperCase()}
              </p>
            </div>

            <div>
              <label
                htmlFor="booking-pin"
                className="block text-xs font-semibold uppercase tracking-wider text-forest"
              >
                {t.pinLabel}
              </label>
              <input
                id="booking-pin"
                type="password"
                inputMode="numeric"
                autoComplete="one-time-code"
                required
                maxLength={8}
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder={t.pinPlaceholder}
                className="mt-1.5 w-full rounded-xl border border-sand bg-sand-soft/40 px-4 py-3.5 text-center font-mono text-lg tracking-[0.35em] text-forest placeholder:tracking-normal placeholder:text-muted/50 focus:border-forest focus:bg-white focus:outline-none"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={verifying}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-forest px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-gold shadow-lg shadow-forest/15 transition hover:bg-forest-deep disabled:opacity-60"
            >
              <ShieldCheck className="h-4 w-4" />
              {verifying ? t.unlockingButton : t.unlockButton}
            </button>

            {isDemoEnvironment && (
              <p className="rounded-xl border border-gold/40 bg-sand-soft/70 px-3.5 py-2.5 text-center text-[11px] text-forest/85">
                {t.demoHint}
              </p>
            )}

            <div className="border-t border-sand pt-5 text-center">
              <p className="text-xs text-muted">{t.needHelpPrompt}</p>
              <div className="mt-3 flex flex-wrap justify-center gap-2.5">
                <a
                  href={getWhatsAppUrl(
                    `Salam Zaki Tours! I need help accessing my booking portal (${code.toUpperCase()}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-sand bg-sand-soft px-4 py-2 text-xs font-semibold text-forest transition hover:border-forest"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-gold-dark" />
                  WhatsApp
                </a>
                <a
                  href={getGmailUrl(
                    `Booking Portal Help — ${code.toUpperCase()}`,
                    `Salam Zaki Tours! I need assistance accessing booking ${code.toUpperCase()}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-sand bg-sand-soft px-4 py-2 text-xs font-semibold text-forest transition hover:border-forest"
                >
                  <Mail className="h-3.5 w-3.5 text-gold-dark" />
                  Gmail
                </a>
              </div>
            </div>
          </form>
        </div>
      </div>
      </section>
    );
  }

  // UNLOCKED PORTAL DASHBOARD + PRINTABLE VOUCHER
  const packedCount = booking.packingList.filter((_, i) =>
    Boolean(checkedGear[i])
  ).length;
  const dateDisplay =
    booking.endDate && booking.endDate !== booking.startDate
      ? `${booking.startDate} → ${booking.endDate}`
      : booking.startDate || "Flexible";

  return (
    <div className="booking-portal-root bg-sand-soft/50 pb-16 sm:pb-24 print:bg-white print:pt-0 print:pb-0">
      {/* Compact Cinematic Header Backdrop for Screen View (Hidden when Printing) */}
      <div className="relative h-24 w-full overflow-hidden bg-forest sm:h-32 print:hidden">
        <HeroCinematicLoop reel="multiday" overlayVariant="page" />
      </div>

      <div className="mx-auto mt-6 max-w-5xl px-4 sm:mt-8 sm:px-6 lg:px-8 print:mt-0 print:max-w-none print:px-0">
        {/* Print-Only Official Voucher Masthead */}
        <div className="mb-6 hidden items-center justify-between border-b-2 border-forest pb-4 print:flex">
          <div className="flex items-center gap-3">
            <Image
              src="/images/zaki-emblem.png"
              alt={siteConfig.name}
              width={48}
              height={48}
              className="object-contain"
            />
            <div>
              <p className="font-serif text-xl font-bold text-forest">
                {siteConfig.name}
              </p>
              <p className="text-xs text-muted">{t.voucherHeaderNote}</p>
            </div>
          </div>
          <div className="text-right text-xs text-forest">
            <p className="font-semibold">{siteConfig.phoneDisplay}</p>
            <p>{siteConfig.email}</p>
            <p className="text-muted">{siteConfig.location}</p>
          </div>
        </div>

        {/* Action Toolbar (Hidden when printing) */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
            <ShieldCheck className="h-4 w-4" />
            {t.eyebrow}
          </span>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold shadow-md transition hover:bg-forest-deep"
            >
              <Printer className="h-4 w-4" />
              {t.printVoucherCta}
            </button>
            <button
              type="button"
              onClick={handleLock}
              className="inline-flex items-center gap-1.5 rounded-full border border-sand bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-forest transition hover:border-forest"
            >
              <Lock className="h-3.5 w-3.5" />
              {t.lockPortalCta}
            </button>
          </div>
        </div>

        {/* Trip Header Card */}
        <div className="overflow-hidden rounded-3xl border border-sand bg-forest text-white shadow-2xl shadow-forest/15 print:rounded-xl print:border-forest/30 print:bg-white print:text-forest print:shadow-none">
          <div className="p-6 sm:p-10 print:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="rounded-full border border-gold/50 bg-gold/15 px-3.5 py-1 font-mono text-xs font-bold tracking-widest text-gold print:border-forest print:bg-sand-soft print:text-forest">
                {booking.code}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-semibold uppercase tracking-wider ${statusPillClasses(
                  booking.status
                )}`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {t.statusLabels[booking.status] || booking.status}
              </span>
            </div>

            <h1 className="mt-4 font-serif text-3xl font-medium leading-tight sm:text-4xl print:text-2xl">
              {booking.excursionTitle}
            </h1>
            <p className="mt-1.5 text-sm text-sand/85 print:text-muted">
              {booking.travelerName} · {booking.category}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 border-t border-gold/25 pt-5 sm:grid-cols-3 print:mt-4 print:grid-cols-3 print:border-sand print:pt-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-white/5 text-gold print:border-sand print:bg-sand-soft print:text-forest">
                  <Calendar className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-gold print:text-muted">
                    {t.tripDatesLabel}
                  </p>
                  <p className="text-sm font-medium">{dateDisplay}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-white/5 text-gold print:border-sand print:bg-sand-soft print:text-forest">
                  <Users className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-gold print:text-muted">
                    {t.travelersLabel}
                  </p>
                  <p className="text-sm font-medium">{booking.travelers}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-white/5 text-gold print:border-sand print:bg-sand-soft print:text-forest">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-gold print:text-muted">
                    {dict.inquiry.basedInLabel}
                  </p>
                  <p className="text-sm font-medium">{siteConfig.shortName}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Financial Summary & Assigned Guide Row */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 print:mt-4 print:grid-cols-12 print:gap-4">
          {/* Financial Summary */}
          <div className="rounded-3xl border border-sand bg-white p-6 shadow-sm lg:col-span-7 print:col-span-7 print:rounded-xl print:p-4">
            <h2 className="flex items-center gap-2 font-serif text-2xl font-medium text-forest print:text-lg">
              <Wallet className="h-5 w-5 text-gold-dark" />
              {t.financialTitle}
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-3 print:mt-3 print:grid-cols-3">
              <div className="rounded-2xl border border-sand bg-sand-soft/50 p-4 print:p-3">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">
                  {t.totalPriceLabel}
                </p>
                <div className="mt-1">
                  <PriceDisplay
                    amountEur={booking.totalEur}
                    className="font-serif text-2xl font-bold text-forest print:text-lg"
                    settledInEurLabel={dict.currency.settledInEur}
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 print:p-3">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-emerald-800">
                  {t.depositPaidLabel}
                </p>
                <div className="mt-1">
                  <PriceDisplay
                    amountEur={booking.depositEur}
                    className="font-serif text-2xl font-bold text-emerald-800 print:text-lg"
                    settledInEurLabel={dict.currency.settledInEur}
                  />
                </div>
              </div>

              <div
                className={`rounded-2xl border p-4 print:p-3 ${
                  booking.balanceDueEur > 0
                    ? "border-gold bg-forest text-white print:bg-sand-soft print:text-forest"
                    : "border-emerald-300 bg-emerald-100/70 text-emerald-900"
                }`}
              >
                <p
                  className={`text-[10px] font-semibold uppercase tracking-wider ${
                    booking.balanceDueEur > 0
                      ? "text-gold print:text-forest"
                      : "text-emerald-800"
                  }`}
                >
                  {t.balanceDueLabel}
                </p>
                <div className="mt-1">
                  {booking.balanceDueEur > 0 ? (
                    <PriceDisplay
                      amountEur={booking.balanceDueEur}
                      className="font-serif text-2xl font-bold print:text-lg"
                      noteClassName="block text-[10px] text-sand/75 print:text-muted mt-0.5"
                      settledInEurLabel={dict.currency.settledInEur}
                    />
                  ) : (
                    <p className="font-serif text-xl font-bold">
                      {t.paidInFull}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {booking.notes && (
              <div className="mt-5 rounded-2xl border border-gold/30 bg-sand-soft/60 p-4 print:mt-3 print:p-3">
                <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-gold-dark">
                  <FileText className="h-3.5 w-3.5" />
                  {t.notesTitle}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-forest/90 print:text-xs">
                  {booking.notes}
                </p>
              </div>
            )}
          </div>

          {/* Assigned Guide Card */}
          <div className="rounded-3xl border border-sand bg-white p-6 shadow-sm lg:col-span-5 print:col-span-5 print:rounded-xl print:p-4">
            <h2 className="font-serif text-2xl font-medium text-forest print:text-lg">
              {t.guideTitle}
            </h2>

            {booking.guide ? (
              <div className="mt-4">
                <div className="flex items-center gap-4">
                  {booking.guide.photo ? (
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-gold/40">
                      <Image
                        src={booking.guide.photo}
                        alt={booking.guide.name}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-gold/40 bg-forest font-serif text-2xl font-bold text-gold">
                      {booking.guide.name
                        .split(" ")
                        .map((p) => p[0])
                        .slice(0, 2)
                        .join("")}
                    </div>
                  )}
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-forest">
                      {booking.guide.name}
                    </h3>
                    <p className="text-xs font-medium text-gold-dark">
                      {booking.guide.role}
                    </p>
                    <p className="mt-0.5 text-xs text-muted">
                      {booking.guide.phoneDisplay}
                    </p>
                  </div>
                </div>

                <div className="mt-4 space-y-2 text-xs text-forest/90">
                  <p className="flex items-center gap-2">
                    <Globe className="h-3.5 w-3.5 shrink-0 text-gold-dark" />
                    <span>
                      <strong>{t.guideLanguagesLabel}:</strong>{" "}
                      {booking.guide.languages}
                    </span>
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-dark" />
                    <span>
                      <strong>{t.guideRegionLabel}:</strong>{" "}
                      {booking.guide.region}
                    </span>
                  </p>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-muted">
                  {booking.guide.bio || t.guideFallbackBio}
                </p>

                <a
                  href={booking.guide.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-forest px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-gold transition hover:bg-forest-deep print:hidden"
                >
                  <MessageCircle className="h-4 w-4" />
                  {t.guideWhatsappCta}
                </a>
              </div>
            ) : (
              <div className="mt-4 text-sm text-muted">
                <p>{t.guideFallbackBio}</p>
                <a
                  href={getWhatsAppUrl(
                    `Salam Zaki Tours! Checking in on booking ${booking.code}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-xl bg-forest px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-gold print:hidden"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Concierge
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Itinerary & Interactive Packing Checklist */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 print:mt-4 print:block">
          {/* Day-by-Day Itinerary */}
          <div className="rounded-3xl border border-sand bg-white p-6 shadow-sm lg:col-span-7 print:rounded-xl print:p-4">
            <h2 className="font-serif text-2xl font-medium text-forest print:text-lg">
              {t.itineraryTitle}
            </h2>
            <div className="mt-6 space-y-5 border-l border-gold/50 pl-6 print:mt-3 print:space-y-3">
              {booking.itinerary.map((stage, idx) => (
                <div key={`${idx}-${stage.step}`} className="relative">
                  <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-gold" />
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                    {stage.step}
                  </p>
                  <h3 className="mt-0.5 font-serif text-xl font-medium text-forest print:text-base">
                    {stage.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted print:text-xs">
                    {stage.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Packing List (hidden from single-page voucher print so voucher fits cleanly on 1 page) */}
          <div className="rounded-3xl border border-sand bg-white p-6 shadow-sm lg:col-span-5 print:hidden">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="flex items-center gap-2 font-serif text-2xl font-medium text-forest">
                  <Backpack className="h-5 w-5 text-gold-dark" />
                  {t.packingTitle}
                </h2>
                <p className="mt-1 text-xs text-muted">{t.packingSubtitle}</p>
              </div>
              <span className="rounded-full bg-sand-soft px-3 py-1 text-xs font-bold text-forest">
                {packedCount}/{booking.packingList.length}
              </span>
            </div>

            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-sand">
              <div
                className="h-full rounded-full bg-forest transition-all duration-300"
                style={{
                  width: `${
                    booking.packingList.length > 0
                      ? Math.round(
                          (packedCount / booking.packingList.length) * 100
                        )
                      : 0
                  }%`,
                }}
              />
            </div>

            <ul className="mt-4 space-y-2">
              {booking.packingList.map((item, idx) => {
                const done = Boolean(checkedGear[idx]);
                return (
                  <li key={`${idx}-${item}`}>
                    <button
                      type="button"
                      onClick={() => togglePackingItem(idx)}
                      className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left text-xs transition ${
                        done
                          ? "border-forest/30 bg-forest/5 text-muted line-through"
                          : "border-sand bg-sand-soft/30 text-forest hover:border-gold"
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                          done
                            ? "border-forest bg-forest text-gold"
                            : "border-sand bg-white"
                        }`}
                      >
                        {done && <Check className="h-3 w-3" />}
                      </span>
                      <span className="leading-snug">{item}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Verified Post-Trip Review Submission Card (Screen Only) */}
        <div className="mt-6 rounded-3xl border border-gold/40 bg-white p-6 shadow-sm sm:p-8 print:hidden">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                <Star className="h-3.5 w-3.5 fill-gold text-gold" />
                {rt.badgeLabel}
              </p>
              <h2 className="mt-1.5 font-serif text-2xl font-medium text-forest">
                {rt.portalTitle}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                {rt.portalSubtitle}
              </p>
            </div>
          </div>

          {reviewSent ? (
            <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-900">
              <p className="flex items-center gap-2 font-serif text-xl font-semibold">
                <CheckCircle2 className="h-5 w-5 text-emerald-700" />
                {rt.successTitle}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-emerald-800">
                {rt.successBody}
              </p>
            </div>
          ) : (
            <form onSubmit={handleReviewSubmit} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-forest">
                    {rt.ratingLabel}
                  </span>
                  <div className="mt-2 flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((starVal) => (
                      <button
                        key={starVal}
                        type="button"
                        onClick={() => setReviewRating(starVal)}
                        aria-label={`${starVal} / 5`}
                        className="rounded-lg p-1 transition hover:scale-110"
                      >
                        <Star
                          className={`h-6 w-6 ${
                            starVal <= reviewRating
                              ? "fill-gold text-gold"
                              : "text-sand"
                          }`}
                        />
                      </button>
                    ))}
                    <span className="ml-2 text-xs font-bold text-forest">
                      {reviewRating} / 5
                    </span>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="portal-review-country"
                    className="block text-xs font-semibold uppercase tracking-wider text-forest"
                  >
                    {rt.countryLabel}
                  </label>
                  <input
                    id="portal-review-country"
                    type="text"
                    value={reviewCountry}
                    onChange={(e) => setReviewCountry(e.target.value)}
                    placeholder={rt.countryPlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-sand bg-sand-soft/40 px-4 py-2.5 text-sm text-forest placeholder:text-muted/60 focus:border-forest focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="portal-review-quote"
                  className="block text-xs font-semibold uppercase tracking-wider text-forest"
                >
                  {rt.quoteLabel}
                </label>
                <textarea
                  id="portal-review-quote"
                  rows={3}
                  required
                  minLength={10}
                  value={reviewQuote}
                  onChange={(e) => setReviewQuote(e.target.value)}
                  placeholder={rt.quotePlaceholder}
                  className="mt-1.5 w-full rounded-xl border border-sand bg-sand-soft/40 px-4 py-3 text-sm text-forest placeholder:text-muted/60 focus:border-forest focus:bg-white focus:outline-none"
                />
              </div>

              {reviewError && (
                <p
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700"
                >
                  {reviewError}
                </p>
              )}

              <button
                type="submit"
                disabled={reviewSubmitting}
                className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-gold transition hover:bg-forest-deep disabled:opacity-60"
              >
                <Send className="h-3.5 w-3.5" />
                {reviewSubmitting ? rt.submitLoading : rt.submitIdle}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
