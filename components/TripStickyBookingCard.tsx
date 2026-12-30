"use client";

import { useState } from "react";
import {
  Check,
  CheckCircle2,
  Copy,
  FileDown,
  MessageCircle,
  Minus,
  Plus,
  Send,
  Share2,
} from "lucide-react";
import { getWhatsAppUrl } from "@/data/siteConfig";
import { trackWhatsAppClick } from "@/lib/analytics";
import { getGrowthDict } from "@/lib/i18n/growthFeatures";
import type { Dictionary, Locale } from "@/lib/i18n";
import PriceDisplay from "@/components/PriceDisplay";

interface TripStickyBookingCardProps {
  locale: Locale;
  dict: Dictionary;
  slug: string;
  title: string;
  duration: string;
  basePriceEur: number;
  groupDiscountStepEur?: number;
  soloSupplementEur?: number;
}

export function calculatePerPersonEur(
  basePriceEur: number,
  groupSize: number,
  groupDiscountStepEur?: number,
  soloSupplementEur?: number
): number {
  if (basePriceEur <= 0) return 0;
  const step =
    typeof groupDiscountStepEur === "number" &&
    Number.isFinite(groupDiscountStepEur) &&
    groupDiscountStepEur >= 0
      ? groupDiscountStepEur
      : 15;
  const soloExtra =
    typeof soloSupplementEur === "number" &&
    Number.isFinite(soloSupplementEur) &&
    soloSupplementEur >= 0
      ? soloSupplementEur
      : Math.min(80, Math.round((basePriceEur * 0.15) / 5) * 5);

  if (groupSize <= 1) {
    return Math.round(basePriceEur + soloExtra);
  }
  if (groupSize <= 2) {
    return Math.round(basePriceEur);
  }
  const tierReduction =
    groupSize <= 4 ? step : groupSize <= 7 ? step * 2 : step * 3;
  const minSafe = Math.max(25, Math.round(basePriceEur * 0.55));
  return Math.max(minSafe, Math.round(basePriceEur - tierReduction));
}

export default function TripStickyBookingCard({
  locale,
  dict,
  slug,
  title,
  duration,
  basePriceEur,
  groupDiscountStepEur,
  soloSupplementEur,
}: TripStickyBookingCardProps) {
  const t = getGrowthDict(locale).stickyBooking;
  const [groupSize, setGroupSize] = useState<number>(2);
  const [copied, setCopied] = useState(false);

  const perPersonEur = calculatePerPersonEur(
    basePriceEur,
    groupSize,
    groupDiscountStepEur,
    soloSupplementEur
  );
  const totalEur = perPersonEur * groupSize;

  const whatsappDirectUrl = getWhatsAppUrl(
    `Salam Zaki Tours! I'm interested in "${title}" (${duration}) for ${groupSize} ${
      groupSize === 1 ? "traveler" : "travelers"
    } (est. €${perPersonEur}/person). Could you share availability and exact quote?`
  );

  const handlePrintTripPdf = () => {
    const prev = document.title;
    document.title = `Zaki-Tours-${slug}`;
    window.print();
    setTimeout(() => {
      document.title = prev;
    }, 500);
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleShareWhatsApp = () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    const shareText = `${title} (${duration}) — Zaki Tours & Adventures: ${url}`;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(shareText)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <>
      {/* Desktop Sticky Luxury Booking & Group Price Calculator */}
      <div className="rounded-3xl border border-gold/40 bg-forest p-6 text-white shadow-2xl shadow-forest/20 print:hidden">
        <div className="flex items-start justify-between gap-3 border-b border-gold/25 pb-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
              {t.perPersonLabel}
            </p>
            <div className="mt-1">
              <PriceDisplay
                amountEur={perPersonEur}
                className="font-serif text-3xl font-bold leading-none text-white"
                noteClassName="block text-[10px] text-sand/75 mt-1"
                settledInEurLabel={dict.currency.settledInEur}
                suffix={dict.excursionsSection.perGuest}
              />
            </div>
          </div>

          <div className="text-right">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-sand/75">
              {t.totalEstimateLabel}
            </p>
            <PriceDisplay
              amountEur={totalEur}
              className="mt-1 font-serif text-lg font-semibold text-gold-light"
              settledInEurLabel={dict.currency.settledInEur}
            />
          </div>
        </div>

        {/* Group Size Selector */}
        <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-gold/25 bg-white/5 px-4 py-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
              {t.groupSizeLabel}
            </p>
            <p className="text-sm font-medium text-white">
              {groupSize === 1 ? t.soloUnit : `${groupSize} ${t.travelersUnit}`}
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-xl border border-gold/30 bg-forest-deep px-2 py-1">
            <button
              type="button"
              onClick={() => setGroupSize((v) => Math.max(1, v - 1))}
              aria-label="Decrease group size"
              className="rounded-lg p-1.5 text-gold transition hover:bg-white/10"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="w-6 text-center text-sm font-bold text-white">
              {groupSize}
            </span>
            <button
              type="button"
              onClick={() => setGroupSize((v) => Math.min(16, v + 1))}
              aria-label="Increase group size"
              className="rounded-lg p-1.5 text-gold transition hover:bg-white/10"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <p className="mt-2 text-[11px] leading-snug text-sand/75">
          {t.groupSavingsNote}
        </p>

        {/* Primary & Secondary CTAs */}
        <div className="mt-5 space-y-2.5">
          <a
            href="#trip-inquiry-section"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-forest shadow-lg shadow-black/20 transition hover:bg-gold-light"
          >
            <Send className="h-3.5 w-3.5" />
            {t.reserveCta}
          </a>

          <a
            href={whatsappDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick("trip_sticky_card", title)}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold/45 bg-white/5 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:border-gold hover:bg-white/10"
          >
            <MessageCircle className="h-4 w-4 text-gold" />
            {t.whatsappCta}
          </a>
        </div>

        {/* Single-Trip PDF Flyer + Share Actions */}
        <div className="mt-4 grid grid-cols-3 gap-2 border-t border-gold/20 pt-4">
          <button
            type="button"
            onClick={handlePrintTripPdf}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-gold/30 bg-white/5 px-2.5 py-2 text-[11px] font-semibold text-sand transition hover:border-gold hover:text-gold"
          >
            <FileDown className="h-3.5 w-3.5 shrink-0 text-gold" />
            <span className="truncate">{t.downloadTripPdf}</span>
          </button>

          <button
            type="button"
            onClick={handleShareWhatsApp}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-gold/30 bg-white/5 px-2.5 py-2 text-[11px] font-semibold text-sand transition hover:border-gold hover:text-gold"
          >
            <Share2 className="h-3.5 w-3.5 shrink-0 text-gold" />
            <span className="truncate">{t.shareWhatsApp}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-gold/30 bg-white/5 px-2.5 py-2 text-[11px] font-semibold text-sand transition hover:border-gold hover:text-gold"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
            ) : (
              <Copy className="h-3.5 w-3.5 shrink-0 text-gold" />
            )}
            <span className="truncate">{copied ? t.copiedLink : t.copyLink}</span>
          </button>
        </div>

        {/* Trust Signal Strip */}
        <ul className="mt-4 space-y-1.5 border-t border-gold/20 pt-4 text-[11px] text-sand/85">
          {t.trustBadges.map((badge) => (
            <li key={badge} className="flex items-center gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-gold" />
              <span>{badge}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Mobile Sticky Bottom CTA Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t border-gold/35 bg-forest-deep/95 px-4 py-2.5 text-white shadow-2xl backdrop-blur-md lg:hidden print:hidden">
        <div className="min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-gold">
            {groupSize === 1 ? t.soloUnit : `${groupSize} ${t.travelersUnit}`}
          </p>
          <PriceDisplay
            amountEur={perPersonEur}
            className="font-serif text-xl font-bold leading-none text-white"
            settledInEurLabel={dict.currency.settledInEur}
            suffix={dict.excursionsSection.perGuest}
          />
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={whatsappDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.whatsappCta}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 bg-white/10 text-gold"
          >
            <MessageCircle className="h-4 w-4" />
          </a>
          <a
            href="#trip-inquiry-section"
            className="inline-flex items-center gap-1.5 rounded-full bg-gold px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-forest"
          >
            {t.reserveCta}
          </a>
        </div>
      </div>
    </>
  );
}
