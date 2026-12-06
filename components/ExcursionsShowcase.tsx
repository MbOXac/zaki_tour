"use client";

import { useMemo, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import {
  ArrowRight,
  BedDouble,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  FileDown,
  MapPin,
  Mountain,
  RotateCcw,
  Scale,
  Search,
  Sun,
  Users,
  X,
} from "lucide-react";
import type {
  ExcursionItem,
  ExperienceCategorySlug,
  ExperiencePillar,
} from "@/data/excursions";
import type { DifficultyLevel, SeasonKey } from "@/lib/readiness";
import type { Dictionary, Locale } from "@/lib/i18n";
import { getGrowthDict } from "@/lib/i18n/growthFeatures";
import AmazighDivider from "@/components/AmazighDivider";
import FallbackImage from "@/components/FallbackImage";
import PriceDisplay from "@/components/PriceDisplay";

interface ExcursionsShowcaseProps {
  locale: Locale;
  dict: Dictionary;
  excursions: ExcursionItem[];
  pillars: ExperiencePillar[];
  initialCategory?: "all" | ExperienceCategorySlug;
  showFilters?: boolean;
  showViewAllButton?: boolean;
  hideHeader?: boolean;
}

type DurationBucket = "all" | "1" | "2-5" | "6+";

function extractDurationDays(durationText: string): number {
  const lower = durationText.toLowerCase();
  if (
    lower.includes("hour") ||
    lower.includes("heure") ||
    lower.includes("stunde") ||
    lower.includes("hora") ||
    lower.includes("小时") ||
    lower.includes("evening") ||
    lower.includes("soirée") ||
    lower.includes("half")
  ) {
    return 1;
  }
  const match = durationText.match(/\d+/);
  if (!match) return 1;
  const num = Number(match[0]);
  return Number.isFinite(num) && num > 0 ? num : 1;
}

export default function ExcursionsShowcase({
  locale,
  dict,
  excursions,
  pillars,
  initialCategory = "all",
  showFilters = true,
  showViewAllButton = false,
  hideHeader = false,
}: ExcursionsShowcaseProps) {
  const gf = getGrowthDict(locale).filters;
  const [activeCategory, setActiveCategory] = useState<
    "all" | ExperienceCategorySlug
  >(initialCategory);
  const [searchQuery, setSearchQuery] = useState("");
  const [durationFilter, setDurationFilter] = useState<DurationBucket>("all");
  const [difficultyFilter, setDifficultyFilter] = useState<
    "all" | DifficultyLevel
  >("all");
  const [seasonFilter, setSeasonFilter] = useState<"all" | SeasonKey>("all");
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const hasExtraFilters =
    searchQuery.trim().length > 0 ||
    durationFilter !== "all" ||
    difficultyFilter !== "all" ||
    seasonFilter !== "all" ||
    activeCategory !== "all";

  const resetFilters = () => {
    setActiveCategory("all");
    setSearchQuery("");
    setDurationFilter("all");
    setDifficultyFilter("all");
    setSeasonFilter("all");
  };

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return excursions.filter((item) => {
      if (activeCategory !== "all" && item.category !== activeCategory) {
        return false;
      }
      if (difficultyFilter !== "all" && item.difficultyLevel !== difficultyFilter) {
        return false;
      }
      if (seasonFilter !== "all" && !item.bestSeasons.includes(seasonFilter)) {
        return false;
      }
      if (durationFilter !== "all") {
        const days = extractDurationDays(item.duration);
        if (durationFilter === "1" && days > 1) return false;
        if (durationFilter === "2-5" && (days < 2 || days > 5)) return false;
        if (durationFilter === "6+" && days < 6) return false;
      }
      if (q) {
        const haystack = [
          item.title,
          item.location,
          item.summary,
          item.categoryLabel,
          ...item.highlights,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [
    excursions,
    activeCategory,
    difficultyFilter,
    seasonFilter,
    durationFilter,
    searchQuery,
  ]);

  const compareTrips = useMemo(
    () => excursions.filter((e) => compareIds.includes(e.id)),
    [excursions, compareIds]
  );

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  return (
    <section
      id="excursions"
      className="relative border-y border-sand bg-sand-soft py-14 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {!hideHeader && (
          <div className="flex flex-col items-center text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-dark">
              {dict.excursionsSection.eyebrow}
            </p>
            <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight text-forest sm:text-5xl">
              {dict.excursionsSection.title}
            </h2>
            <AmazighDivider className="my-6" />
            <p className="max-w-2xl text-base leading-relaxed text-muted">
              {dict.excursionsSection.subtitle}
            </p>
          </div>
        )}

        {showFilters && (
          <div className={hideHeader ? "mb-10" : "mt-10"}>
            {/* Category Tabs + PDF Catalog CTA */}
            <div
              className="flex flex-wrap items-center justify-center gap-2.5"
              role="tablist"
              aria-label="Filter excursions"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === "all"}
                onClick={() => setActiveCategory("all")}
                className={`rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                  activeCategory === "all"
                    ? "bg-forest text-gold shadow-md shadow-forest/15"
                    : "border border-sand bg-white text-forest/80 hover:border-gold hover:text-forest"
                }`}
              >
                {dict.excursionsSection.allFilter} ({excursions.length})
              </button>

              {pillars.map((pillar) => {
                const isSelected = activeCategory === pillar.slug;
                return (
                  <button
                    key={pillar.slug}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(pillar.slug)}
                    className={`rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                      isSelected
                        ? "bg-forest text-gold shadow-md shadow-forest/15"
                        : "border border-sand bg-white text-forest/80 hover:border-gold hover:text-forest"
                    }`}
                  >
                    {pillar.shortTitle}
                  </button>
                );
              })}

              <Link
                href={`/${locale}/catalog`}
                className="inline-flex items-center gap-1.5 rounded-full border border-gold/70 bg-forest/5 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition hover:bg-forest hover:text-gold"
              >
                <FileDown className="h-3.5 w-3.5 text-gold-dark" />
                {dict.catalog.downloadButton}
              </Link>
            </div>

            {/* Smart Multi-Parameter Filter Bar */}
            <div className="mt-5 rounded-2xl border border-sand bg-white/95 p-3.5 shadow-sm sm:p-4">
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-12">
                <div className="relative lg:col-span-4">
                  <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={gf.searchPlaceholder}
                    className="w-full rounded-xl border border-sand bg-sand-soft/40 py-2.5 pr-3.5 pl-10 text-xs text-forest placeholder:text-muted/70 focus:border-forest focus:bg-white focus:outline-none"
                  />
                </div>

                <select
                  aria-label={gf.durationAll}
                  value={durationFilter}
                  onChange={(e) =>
                    setDurationFilter(e.target.value as DurationBucket)
                  }
                  className="rounded-xl border border-sand bg-sand-soft/40 px-3 py-2.5 text-xs font-medium text-forest focus:border-forest focus:bg-white focus:outline-none lg:col-span-2"
                >
                  <option value="all">{gf.durationAll}</option>
                  <option value="1">{gf.durationDay}</option>
                  <option value="2-5">{gf.durationMid}</option>
                  <option value="6+">{gf.durationLong}</option>
                </select>

                <select
                  aria-label={gf.difficultyAll}
                  value={difficultyFilter}
                  onChange={(e) =>
                    setDifficultyFilter(
                      e.target.value as "all" | DifficultyLevel
                    )
                  }
                  className="rounded-xl border border-sand bg-sand-soft/40 px-3 py-2.5 text-xs font-medium text-forest focus:border-forest focus:bg-white focus:outline-none lg:col-span-2"
                >
                  <option value="all">{gf.difficultyAll}</option>
                  <option value="easy">{dict.readiness.levels.easy}</option>
                  <option value="moderate">
                    {dict.readiness.levels.moderate}
                  </option>
                  <option value="challenging">
                    {dict.readiness.levels.challenging}
                  </option>
                  <option value="expert">{dict.readiness.levels.expert}</option>
                </select>

                <select
                  aria-label={gf.seasonAll}
                  value={seasonFilter}
                  onChange={(e) =>
                    setSeasonFilter(e.target.value as "all" | SeasonKey)
                  }
                  className="rounded-xl border border-sand bg-sand-soft/40 px-3 py-2.5 text-xs font-medium text-forest focus:border-forest focus:bg-white focus:outline-none lg:col-span-2"
                >
                  <option value="all">{gf.seasonAll}</option>
                  <option value="spring">{dict.readiness.seasons.spring}</option>
                  <option value="summer">{dict.readiness.seasons.summer}</option>
                  <option value="autumn">{dict.readiness.seasons.autumn}</option>
                  <option value="winter">{dict.readiness.seasons.winter}</option>
                </select>

                <div className="flex items-center justify-between gap-2 lg:col-span-2 lg:justify-end">
                  <span className="text-[11px] font-semibold text-muted">
                    {filtered.length} {gf.resultsCount}
                  </span>
                  {hasExtraFilters && (
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="inline-flex items-center gap-1 rounded-lg border border-sand px-2.5 py-1.5 text-[11px] font-semibold text-forest transition hover:border-forest"
                    >
                      <RotateCcw className="h-3 w-3" />
                      {gf.clearFilters}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Editorial Excursion Cards */}
        {filtered.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-sand bg-white px-6 py-14 text-center shadow-sm">
            <p className="text-sm text-muted">{gf.noResults}</p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={resetFilters}
                className="rounded-full bg-forest px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-gold"
              >
                {gf.clearFilters}
              </button>
              <Link
                href={`/${locale}/custom-trip`}
                className="rounded-full border border-sand px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-forest hover:border-forest"
              >
                {dict.customTrip.bannerCta}
              </Link>
            </div>
          </div>
        ) : (
          <div
            className={`${hideHeader && !showFilters ? "" : "mt-10"} grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3`}
          >
            {filtered.map((item) => {
              const isCompared = compareIds.includes(item.id);
              return (
                <article
                  key={item.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-sand bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-gold/70 hover:shadow-xl hover:shadow-forest/10"
                >
                  <div className="relative h-52 w-full overflow-hidden bg-forest sm:h-60">
                    <Link
                      href={`/${locale}/excursions/${item.slug}`}
                      className="relative block h-full w-full"
                    >
                      <FallbackImage
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-forest/75 via-transparent to-transparent" />
                    </Link>

                    <span className="pointer-events-none absolute top-4 left-4 rounded-full bg-forest/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold backdrop-blur-sm">
                      {item.categoryLabel}
                    </span>

                    <button
                      type="button"
                      onClick={() => toggleCompare(item.id)}
                      className={`absolute top-4 right-4 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider backdrop-blur-sm transition ${
                        isCompared
                          ? "bg-gold text-forest shadow-md"
                          : "border border-white/30 bg-forest/75 text-white hover:border-gold hover:text-gold"
                      }`}
                      title={gf.compareMaxHint}
                    >
                      {isCompared ? (
                        <Check className="h-3 w-3" />
                      ) : (
                        <Scale className="h-3 w-3" />
                      )}
                      {isCompared ? gf.compareAdded : gf.compareAdd}
                    </button>

                    <div className="pointer-events-none absolute right-4 bottom-4 rounded-xl bg-white/95 px-3.5 py-1.5 text-right shadow-md backdrop-blur-sm">
                      <span className="block text-[10px] font-medium uppercase tracking-wider text-muted">
                        {dict.excursionsSection.fromLabel}
                      </span>
                      <PriceDisplay
                        amountEur={item.priceEur}
                        className="font-serif text-xl font-bold leading-none text-forest"
                        noteClassName="block text-[9px] font-normal text-muted mt-0.5"
                        settledInEurLabel={dict.currency.settledInEur}
                        suffix={dict.excursionsSection.perGuest}
                      />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-gold-dark" />
                        {item.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5 text-gold-dark" />
                        {item.groupType}
                      </span>
                    </div>

                    {/* Mountain Readiness Badges */}
                    <div className="mt-3 flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 rounded-full border border-sand bg-sand-soft px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-forest">
                        <Compass className="h-3 w-3 text-gold-dark" />
                        {dict.readiness.levels[item.difficultyLevel] ||
                          item.difficulty}
                      </span>
                      {typeof item.maxAltitudeMeters === "number" &&
                        item.maxAltitudeMeters > 0 && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-sand bg-sand-soft px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-forest">
                            <Mountain className="h-3 w-3 text-gold-dark" />
                            {item.maxAltitudeMeters.toLocaleString("en-US")}m
                          </span>
                        )}
                      {item.bestSeasons.length > 0 && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-sand bg-sand-soft px-2.5 py-0.5 text-[10px] font-medium text-muted">
                          <Sun className="h-3 w-3 text-gold-dark" />
                          {item.bestSeasons
                            .map((s) => dict.readiness.seasons[s])
                            .join(" · ")}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 font-serif text-2xl font-medium leading-snug text-forest">
                      <Link
                        href={`/${locale}/excursions/${item.slug}`}
                        className="transition-colors hover:text-gold-dark"
                      >
                        {item.title}
                      </Link>
                    </h3>

                    <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-gold-dark">
                      <MapPin className="h-3.5 w-3.5 shrink-0" />
                      {item.location}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {item.summary}
                    </p>

                    <ul className="mt-4 space-y-1.5 border-t border-sand-soft pt-4">
                      {item.highlights.slice(0, 3).map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-center gap-2 text-xs text-forest/85"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-gold-dark" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-col gap-2.5 pt-2 sm:flex-row sm:items-center">
                      <Link
                        href={`/${locale}/excursions/${item.slug}`}
                        className="group/btn inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-forest px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-gold transition hover:bg-forest-deep"
                      >
                        {dict.excursionsSection.viewItinerary}
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-1" />
                      </Link>
                      <Link
                        href={`/${locale}/contact?tour=${encodeURIComponent(item.slug)}`}
                        className="inline-flex items-center justify-center rounded-xl border border-sand bg-sand-soft/60 px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition hover:border-forest hover:bg-white"
                      >
                        {dict.excursionsSection.inquireNow}
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {showViewAllButton && (
          <div className="mt-14 text-center">
            <Link
              href={`/${locale}/excursions`}
              className="group inline-flex items-center gap-2.5 rounded-full border border-forest bg-transparent px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-forest transition hover:bg-forest hover:text-gold"
            >
              {dict.excursionsSection.viewAllCta}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        )}
      </div>

      {/* Floating Comparison Bar (Portaled to document.body) */}
      {compareTrips.length > 0 &&
        typeof document !== "undefined" &&
        createPortal(
          <div className="fixed inset-x-3 bottom-4 z-50 mx-auto max-w-2xl rounded-2xl border border-gold/50 bg-forest-deep/95 px-4 py-3 text-white shadow-2xl backdrop-blur-md print:hidden">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Scale className="h-4 w-4 shrink-0 text-gold" />
                <div>
                  <p className="text-xs font-semibold text-white">
                    {gf.compareBarTitle} ({compareTrips.length}/3)
                  </p>
                  <p className="max-w-xs truncate text-[11px] text-sand/80">
                    {compareTrips.map((c) => c.title).join(" · ")}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCompareIds([])}
                  className="rounded-full border border-white/25 px-3 py-1.5 text-[11px] font-semibold text-sand hover:border-white"
                >
                  {gf.compareClear}
                </button>
                <button
                  type="button"
                  onClick={() => setCompareOpen(true)}
                  className="rounded-full bg-gold px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-forest hover:bg-gold-light"
                >
                  {gf.compareNow}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* Side-by-Side Comparison Modal (Portaled to document.body) */}
      {compareOpen &&
        compareTrips.length > 0 &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex h-[100dvh] w-screen items-center justify-center bg-forest-deep/85 p-3 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={gf.compareModalTitle}
          >
            <div
              className="fixed inset-0"
              onClick={() => setCompareOpen(false)}
              aria-hidden="true"
            />
            <div className="relative z-10 flex max-h-[88dvh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-gold/40 bg-white shadow-2xl">
              <div className="flex items-center justify-between border-b border-sand bg-forest px-5 py-4 text-white sm:px-6">
                <h2 className="flex items-center gap-2 font-serif text-xl font-medium sm:text-2xl">
                  <Scale className="h-5 w-5 text-gold" />
                  {gf.compareModalTitle}
                </h2>
                <button
                  type="button"
                  onClick={() => setCompareOpen(false)}
                  aria-label="Close comparison"
                  className="rounded-full border border-gold/40 p-2 text-gold hover:bg-white/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="overflow-auto p-4 sm:p-6">
                <div
                  className={`grid gap-4 ${
                    compareTrips.length === 1
                      ? "grid-cols-1"
                      : compareTrips.length === 2
                        ? "grid-cols-1 sm:grid-cols-2"
                        : "grid-cols-1 md:grid-cols-3"
                  }`}
                >
                  {compareTrips.map((trip) => (
                    <div
                      key={trip.id}
                      className="flex flex-col rounded-2xl border border-sand bg-sand-soft/35 p-4"
                    >
                      <div className="relative h-36 overflow-hidden rounded-xl bg-forest">
                        <FallbackImage
                          src={trip.image}
                          alt={trip.title}
                          fill
                          sizes="300px"
                          className="object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => toggleCompare(trip.id)}
                          className="absolute top-2 right-2 rounded-full bg-forest/85 p-1 text-gold hover:bg-forest"
                          aria-label="Remove from comparison"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <h3 className="mt-3 font-serif text-xl font-semibold text-forest">
                        {trip.title}
                      </h3>

                      <div className="mt-3 space-y-2 border-t border-sand pt-3 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="text-muted">
                            {dict.excursionsSection.fromLabel}
                          </span>
                          <PriceDisplay
                            amountEur={trip.priceEur}
                            className="font-serif text-lg font-bold text-forest"
                            settledInEurLabel={dict.currency.settledInEur}
                            suffix={dict.excursionsSection.perGuest}
                          />
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-muted">
                            {dict.excursionsSection.durationLabel}
                          </span>
                          <span className="font-semibold text-forest">
                            {trip.duration}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-muted">
                            {dict.excursionsSection.difficultyLabel}
                          </span>
                          <span className="font-semibold text-forest">
                            {dict.readiness.levels[trip.difficultyLevel] ||
                              trip.difficulty}
                          </span>
                        </div>
                        {typeof trip.maxAltitudeMeters === "number" &&
                          trip.maxAltitudeMeters > 0 && (
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-muted">
                                {dict.readiness.maxAltitudeLabel}
                              </span>
                              <span className="font-semibold text-forest">
                                {trip.maxAltitudeMeters.toLocaleString("en-US")}m
                              </span>
                            </div>
                          )}
                        {trip.overnightStyle && (
                          <div className="flex items-start justify-between gap-2">
                            <span className="inline-flex items-center gap-1 text-muted">
                              <BedDouble className="h-3 w-3" />
                              {dict.excursionsSection.overnightLabel}
                            </span>
                            <span className="text-right font-medium text-forest">
                              {trip.overnightStyle}
                            </span>
                          </div>
                        )}
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-muted">
                            {dict.readiness.bestSeasonsLabel}
                          </span>
                          <span className="font-medium text-forest">
                            {trip.bestSeasons
                              .map((s) => dict.readiness.seasons[s])
                              .join(" · ")}
                          </span>
                        </div>
                      </div>

                      <ul className="mt-3 space-y-1 border-t border-sand pt-3 text-[11px] text-forest/90">
                        {trip.highlights.slice(0, 3).map((h) => (
                          <li key={h} className="flex items-start gap-1.5">
                            <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-gold-dark" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-auto pt-4">
                        <Link
                          href={`/${locale}/excursions/${trip.slug}`}
                          onClick={() => setCompareOpen(false)}
                          className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-forest px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-gold hover:bg-forest-deep"
                        >
                          {dict.excursionsSection.viewItinerary}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
