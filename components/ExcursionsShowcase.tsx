"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Compass,
  MapPin,
  Mountain,
  Sun,
  Users,
} from "lucide-react";
import type {
  ExcursionItem,
  ExperienceCategorySlug,
  ExperiencePillar,
} from "@/data/excursions";
import type { Dictionary, Locale } from "@/lib/i18n";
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
  const [activeCategory, setActiveCategory] = useState<
    "all" | ExperienceCategorySlug
  >(initialCategory);

  const filtered =
    activeCategory === "all"
      ? excursions
      : excursions.filter((item) => item.category === activeCategory);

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
          <div
            className={`${hideHeader ? "mb-12" : "mt-10"} flex flex-wrap items-center justify-center gap-2.5`}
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
          </div>
        )}

        {/* Editorial Excursion Cards */}
        <div className={`${hideHeader && !showFilters ? "" : "mt-12"} grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3`}>
          {filtered.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-sand bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-gold/70 hover:shadow-xl hover:shadow-forest/10"
            >
              <Link
                href={`/${locale}/excursions/${item.slug}`}
                className="relative block h-52 w-full overflow-hidden bg-forest sm:h-60"
              >
                <FallbackImage
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest/75 via-transparent to-transparent" />
                <span className="absolute top-4 left-4 rounded-full bg-forest/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold backdrop-blur-sm">
                  {item.categoryLabel}
                </span>
                <div className="absolute right-4 bottom-4 rounded-xl bg-white/95 px-3.5 py-1.5 text-right shadow-md backdrop-blur-sm">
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
              </Link>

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
                    {dict.readiness.levels[item.difficultyLevel] || item.difficulty}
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
          ))}
        </div>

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
    </section>
  );
}
