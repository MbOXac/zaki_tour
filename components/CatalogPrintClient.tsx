"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BedDouble,
  CheckCircle2,
  Clock,
  Compass,
  Download,
  FileText,
  Globe,
  Info,
  Mail,
  MapPin,
  Mountain,
  Phone,
  Users,
  XCircle,
} from "lucide-react";
import type {
  ExcursionItem,
  ExperienceCategorySlug,
  ExperiencePillar,
} from "@/data/excursions";
import { siteConfig } from "@/data/siteConfig";
import type { Dictionary, Locale } from "@/lib/i18n";
import PageHero from "@/components/PageHero";
import PriceDisplay from "@/components/PriceDisplay";

interface CatalogPrintClientProps {
  locale: Locale;
  dict: Dictionary;
  excursions: ExcursionItem[];
  pillars: ExperiencePillar[];
  siteUrl: string;
}

export default function CatalogPrintClient({
  locale,
  dict,
  excursions,
  pillars,
  siteUrl,
}: CatalogPrintClientProps) {
  const t = dict.catalog;
  const [selectedCategory, setSelectedCategory] = useState<
    "all" | ExperienceCategorySlug
  >("all");
  const [detailMode, setDetailMode] = useState<"full" | "compact">("full");
  const [showPrices, setShowPrices] = useState<boolean>(true);

  const filtered = useMemo(
    () =>
      selectedCategory === "all"
        ? excursions
        : excursions.filter((item) => item.category === selectedCategory),
    [excursions, selectedCategory]
  );

  const handleDownloadPdf = () => {
    const prevTitle = document.title;
    const year = new Date().getFullYear();
    const catSuffix =
      selectedCategory === "all" ? "All-Trips" : selectedCategory;
    document.title = `Zaki-Tours-Catalog-${locale.toUpperCase()}-${catSuffix}-${year}`;
    window.print();
    setTimeout(() => {
      document.title = prevTitle;
    }, 500);
  };

  return (
    <div className="min-h-screen bg-sand-soft/70 pb-16 print:min-h-0 print:bg-white print:pt-0 print:pb-0">
      {/* Cinematic Dark Hero Header for Screen View (Hidden in PDF / Print) */}
      <PageHero
        eyebrow={t.coverEyebrow}
        title={t.coverTitle}
        subtitle={t.coverSubtitle}
        reel="multiday"
        compact={true}
        className="print:hidden"
      />

      {/* Sticky Interactive Control Bar (Hidden in PDF / Print) */}
      <div className="mx-auto mt-8 mb-8 max-w-5xl px-4 sm:px-6 print:hidden">
        <div className="rounded-3xl border border-sand bg-white p-5 shadow-xl shadow-forest/10 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <Link
                href={`/${locale}/excursions`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold-dark transition hover:text-forest"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                {t.backToExcursions}
              </Link>
              <h2 className="mt-1.5 font-serif text-xl font-medium text-forest sm:text-2xl">
                {t.downloadButton}
              </h2>
              <p className="mt-0.5 text-xs text-muted">
                {filtered.length} {t.tripsIncludedLabel}
              </p>
            </div>

            <button
              type="button"
              onClick={handleDownloadPdf}
              className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold shadow-lg shadow-forest/20 transition hover:bg-forest-deep sm:w-auto"
            >
              <Download className="h-4 w-4" />
              {t.printButton}
            </button>
          </div>

          {/* Filter & Layout Controls */}
          <div className="mt-5 flex flex-col gap-3 border-t border-sand pt-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Category Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                className={`rounded-full px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider transition ${
                  selectedCategory === "all"
                    ? "bg-forest text-gold"
                    : "border border-sand bg-sand-soft/50 text-forest hover:border-gold"
                }`}
              >
                {t.allTripsFilter} ({excursions.length})
              </button>
              {pillars.map((pillar) => {
                const count = excursions.filter(
                  (e) => e.category === pillar.slug
                ).length;
                if (count === 0) return null;
                const active = selectedCategory === pillar.slug;
                return (
                  <button
                    key={pillar.slug}
                    type="button"
                    onClick={() => setSelectedCategory(pillar.slug)}
                    className={`rounded-full px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider transition ${
                      active
                        ? "bg-forest text-gold"
                        : "border border-sand bg-sand-soft/50 text-forest hover:border-gold"
                    }`}
                  >
                    {pillar.shortTitle} ({count})
                  </button>
                );
              })}
            </div>

            {/* Mode & Price Toggles */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-full border border-sand bg-sand-soft/60 p-0.5 text-[11px] font-semibold">
                <button
                  type="button"
                  onClick={() => setDetailMode("full")}
                  className={`rounded-full px-3 py-1 transition ${
                    detailMode === "full"
                      ? "bg-forest text-gold"
                      : "text-forest/80 hover:text-forest"
                  }`}
                >
                  {t.fullItineraryLabel}
                </button>
                <button
                  type="button"
                  onClick={() => setDetailMode("compact")}
                  className={`rounded-full px-3 py-1 transition ${
                    detailMode === "compact"
                      ? "bg-forest text-gold"
                      : "text-forest/80 hover:text-forest"
                  }`}
                >
                  {t.compactViewLabel}
                </button>
              </div>

              <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-sand bg-white px-3.5 py-1.5 text-[11px] font-semibold text-forest">
                <input
                  type="checkbox"
                  checked={showPrices}
                  onChange={(e) => setShowPrices(e.target.checked)}
                  className="h-3.5 w-3.5 accent-forest"
                />
                {t.showPricesLabel}
              </label>
            </div>
          </div>

          <p className="mt-3 flex items-start gap-2 rounded-xl bg-sand-soft/70 px-3.5 py-2.5 text-[11px] leading-relaxed text-forest/85">
            <FileText className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-dark" />
            <span>{t.printHint}</span>
          </p>
        </div>
      </div>

      {/* Printable A4 Brochure Document Container */}
      <div className="mx-auto max-w-5xl space-y-8 px-4 sm:px-6 print:max-w-none print:space-y-0 print:px-0">
        {/* ================= PAGE 1: LUXURY BROCHURE COVER & TOC ================= */}
        <section className="catalog-page-break overflow-hidden rounded-3xl border border-sand bg-white shadow-2xl shadow-forest/10 print:rounded-none print:border-0 print:shadow-none">
          {/* Forest & Gold Cover Header */}
          <div className="bg-forest px-6 py-8 text-white sm:px-10 sm:py-10 print:px-8 print:py-7">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gold/30 pb-5">
              <div className="flex items-center gap-3.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/zaki-emblem.png"
                  alt={siteConfig.name}
                  loading="eager"
                  decoding="sync"
                  className="h-12 w-14 object-contain"
                />
                <div>
                  <p className="font-serif text-2xl font-semibold tracking-wide text-white">
                    {siteConfig.name}
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-gold">
                    {t.directBookingNote}
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-gold/50 bg-gold/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                {t.coverEyebrow} · {new Date().getFullYear()}
              </span>
            </div>

            <div className="mt-6 max-w-3xl">
              <h2 className="font-serif text-3xl font-medium leading-tight text-white sm:text-5xl print:text-4xl">
                {t.coverTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-sand/90 sm:text-base print:text-sm">
                {t.coverSubtitle}
              </p>
            </div>
          </div>

          {/* Hero Landscape Photograph (Real Zaki Tours High Atlas Base Camp) */}
          <div className="relative h-56 w-full overflow-hidden bg-forest-deep sm:h-72 print:h-60">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/gallery/mgoun-tarkeddit-base-camp-snow-peaks.jpg"
              alt={t.coverTitle}
              loading="eager"
              decoding="sync"
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest/65 via-transparent to-transparent" />
            <p className="absolute bottom-3 left-6 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
              Aït Bougmez · High Atlas · Sahara Desert
            </p>
          </div>

          {/* Table of Contents */}
          <div className="p-6 sm:p-10 print:p-7">
            <div className="flex items-center justify-between border-b border-sand pb-3">
              <h3 className="font-serif text-2xl font-medium text-forest">
                {t.tocTitle}
              </h3>
              <span className="text-xs font-semibold uppercase tracking-widest text-gold-dark">
                {filtered.length} {t.tripsIncludedLabel}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {filtered.map((trip, index) => (
                <div
                  key={trip.id}
                  className="flex items-start justify-between gap-3 rounded-xl border border-sand/80 bg-sand-soft/45 px-3.5 py-2.5"
                >
                  <div className="flex min-w-0 items-start gap-2.5">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-forest text-[10px] font-bold text-gold">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <p className="font-serif text-base font-semibold leading-snug text-forest">
                        {trip.title}
                      </p>
                      <p className="mt-0.5 text-[11px] text-muted">
                        {trip.duration} · {trip.categoryLabel}
                      </p>
                    </div>
                  </div>
                  {showPrices && trip.priceEur > 0 && (
                    <div className="shrink-0 text-right">
                      <span className="block text-[9px] uppercase tracking-wider text-muted">
                        {dict.excursionsSection.fromLabel}
                      </span>
                      <PriceDisplay
                        amountEur={trip.priceEur}
                        className="font-serif text-base font-bold text-forest"
                        settledInEurLabel={dict.currency.settledInEur}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Cover Footer Contact Line */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-sand pt-4 text-xs text-muted">
              <span className="inline-flex items-center gap-1.5 font-medium text-forest">
                <Phone className="h-3.5 w-3.5 text-gold-dark" />
                {siteConfig.phoneDisplay}
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium text-forest">
                <Mail className="h-3.5 w-3.5 text-gold-dark" />
                {siteConfig.email}
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium text-forest">
                <Globe className="h-3.5 w-3.5 text-gold-dark" />
                {siteUrl.replace(/^https?:\/\//, "")}
              </span>
            </div>
          </div>
        </section>

        {/* ================= TRIP SHEETS ================= */}
        {filtered.map((trip, index) => (
          <article
            key={trip.id}
            className={`${
              detailMode === "full"
                ? "catalog-page-break"
                : "catalog-avoid-break print:mb-6"
            } overflow-hidden rounded-3xl border border-sand bg-white shadow-lg shadow-forest/5 print:rounded-2xl print:border-sand print:shadow-none`}
          >
            {/* Top Banner Image + Title Overlay */}
            <div className="catalog-avoid-break grid grid-cols-1 border-b border-sand sm:grid-cols-12">
              <div className="relative h-52 bg-forest sm:col-span-5 sm:h-auto sm:min-h-[210px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={trip.image}
                  alt={trip.title}
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-3 left-3 rounded-full bg-forest/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-gold">
                  {String(index + 1).padStart(2, "0")} · {trip.categoryLabel}
                </span>
              </div>

              <div className="flex flex-col justify-between p-5 sm:col-span-7 sm:p-6 print:p-5">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-dark">
                        <MapPin className="h-3 w-3 shrink-0" />
                        {trip.location}
                      </p>
                      <h2 className="mt-1 font-serif text-2xl font-semibold leading-snug text-forest sm:text-3xl print:text-2xl">
                        {trip.title}
                      </h2>
                    </div>
                    {showPrices && trip.priceEur > 0 && (
                      <div className="shrink-0 rounded-xl border border-gold/40 bg-forest px-3.5 py-2 text-right text-white">
                        <span className="block text-[9px] font-semibold uppercase tracking-widest text-gold">
                          {dict.excursionsSection.fromLabel}
                        </span>
                        <PriceDisplay
                          amountEur={trip.priceEur}
                          className="font-serif text-xl font-bold leading-none text-white"
                          noteClassName="block text-[9px] text-sand/75 mt-0.5"
                          settledInEurLabel={dict.currency.settledInEur}
                          suffix={dict.excursionsSection.perGuest}
                        />
                      </div>
                    )}
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-muted sm:text-sm print:text-xs">
                    {trip.summary}
                  </p>
                </div>

                {/* Logistics Strip */}
                <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-sand pt-3 text-[11px] sm:grid-cols-3">
                  <div className="flex items-center gap-1.5 text-forest">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-gold-dark" />
                    <span className="font-medium">{trip.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-forest">
                    <Compass className="h-3.5 w-3.5 shrink-0 text-gold-dark" />
                    <span className="font-medium">
                      {dict.readiness.levels[trip.difficultyLevel] ||
                        trip.difficulty}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-forest">
                    <Users className="h-3.5 w-3.5 shrink-0 text-gold-dark" />
                    <span className="font-medium">{trip.groupType}</span>
                  </div>
                  {typeof trip.maxAltitudeMeters === "number" &&
                    trip.maxAltitudeMeters > 0 && (
                      <div className="flex items-center gap-1.5 text-forest">
                        <Mountain className="h-3.5 w-3.5 shrink-0 text-gold-dark" />
                        <span className="font-medium">
                          {trip.maxAltitudeMeters.toLocaleString("en-US")} m
                        </span>
                      </div>
                    )}
                  {trip.overnightStyle && (
                    <div className="col-span-2 flex items-center gap-1.5 text-forest">
                      <BedDouble className="h-3.5 w-3.5 shrink-0 text-gold-dark" />
                      <span className="font-medium">{trip.overnightStyle}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Body: Highlights, Included/Excluded, and (in Full Mode) Day-by-Day Itinerary */}
            <div className="space-y-5 p-5 sm:p-6 print:space-y-4 print:p-5">
              {/* Highlights */}
              {trip.highlights.length > 0 && (
                <div className="catalog-avoid-break">
                  <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-gold-dark">
                    {dict.excursionsSection.highlightsTitle}
                  </h3>
                  <ul className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                    {trip.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-xs leading-snug text-forest/90"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-dark" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Full Day-by-Day Itinerary */}
              {detailMode === "full" && trip.itinerary.length > 0 && (
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-gold-dark">
                    {dict.excursionsSection.itineraryTitle}
                  </h3>
                  <div className="mt-2.5 space-y-2.5 border-l-2 border-gold/50 pl-4">
                    {trip.itinerary.map((stage, idx) => (
                      <div
                        key={`${trip.id}-${idx}-${stage.step}`}
                        className="catalog-avoid-break"
                      >
                        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-gold-dark">
                          {stage.step} —{" "}
                          <span className="font-serif text-sm font-semibold normal-case tracking-normal text-forest">
                            {stage.title}
                          </span>
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-muted">
                          {stage.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Included & Excluded */}
              <div className="catalog-avoid-break grid grid-cols-1 gap-4 rounded-2xl border border-sand bg-sand-soft/45 p-4 sm:grid-cols-2 print:p-3.5">
                <div>
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-forest">
                    {dict.excursionsSection.includedTitle}
                  </h3>
                  <ul className="mt-2 space-y-1">
                    {trip.included.map((line) => (
                      <li
                        key={line}
                        className="flex items-start gap-1.5 text-[11px] leading-snug text-forest/90"
                      >
                        <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-forest" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-forest">
                    {dict.excursionsSection.excludedTitle}
                  </h3>
                  <ul className="mt-2 space-y-1">
                    {trip.excluded.map((line) => (
                      <li
                        key={line}
                        className="flex items-start gap-1.5 text-[11px] leading-snug text-muted"
                      >
                        <XCircle className="mt-0.5 h-3 w-3 shrink-0 text-muted/70" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Good to Know (Full Mode) */}
              {detailMode === "full" &&
                trip.goodToKnow &&
                trip.goodToKnow.length > 0 && (
                  <div className="catalog-avoid-break rounded-xl border border-gold/40 bg-forest/5 px-4 py-3">
                    <h3 className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-forest">
                      <Info className="h-3.5 w-3.5 text-gold-dark" />
                      {dict.excursionsSection.goodToKnowTitle}
                    </h3>
                    <ul className="mt-1.5 space-y-1">
                      {trip.goodToKnow.map((note) => (
                        <li
                          key={note}
                          className="text-[11px] leading-snug text-forest/85"
                        >
                          • {note}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
            </div>
          </article>
        ))}

        {/* ================= BACK COVER: DIRECT CONTACT & BESPOKE TRIPS ================= */}
        <section className="catalog-avoid-break overflow-hidden rounded-3xl border border-gold/40 bg-forest px-6 py-10 text-center text-white shadow-xl print:mt-6 print:rounded-2xl print:shadow-none">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/zaki-emblem.png"
            alt={siteConfig.name}
            loading="eager"
            decoding="sync"
            className="mx-auto h-12 w-14 object-contain"
          />
          <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
            {siteConfig.name}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-medium text-white">
            {t.contactCoverTitle}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-sand/85">
            {t.contactCoverSubtitle}
          </p>

          <div className="mx-auto mt-6 grid max-w-3xl grid-cols-1 gap-3 border-t border-gold/25 pt-6 text-xs sm:grid-cols-3">
            <div className="rounded-xl border border-gold/25 bg-white/5 px-4 py-3">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-gold">
                WhatsApp / Phone
              </p>
              <p className="mt-1 font-medium text-white">
                {siteConfig.phoneDisplay}
              </p>
            </div>
            <div className="rounded-xl border border-gold/25 bg-white/5 px-4 py-3">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-gold">
                Email
              </p>
              <p className="mt-1 font-medium text-white">{siteConfig.email}</p>
            </div>
            <div className="rounded-xl border border-gold/25 bg-white/5 px-4 py-3">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-gold">
                Website
              </p>
              <p className="mt-1 font-medium text-white">
                {siteUrl.replace(/^https?:\/\//, "")}
              </p>
            </div>
          </div>

          <p className="mt-5 text-[11px] text-sand/70">{t.directBookingNote}</p>
        </section>
      </div>
    </div>
  );
}
