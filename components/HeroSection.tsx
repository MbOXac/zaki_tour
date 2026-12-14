import Link from "next/link";
import { ArrowRight, Coffee, Compass, MapPin, Mountain, Sun } from "lucide-react";
import type { ExperienceCategorySlug, ExperiencePillar } from "@/data/excursions";
import type { Dictionary, Locale } from "@/lib/i18n";
import HeroCinematicLoop from "@/components/HeroCinematicLoop";

interface HeroSectionProps {
  locale: Locale;
  dict: Dictionary;
  pillars: ExperiencePillar[];
}

const pillarIcons: Record<ExperienceCategorySlug, typeof Mountain> = {
  "atlas-hiking": Mountain,
  "desert-adventures": Sun,
  "amazigh-culture": Coffee,
  "multiday-tours": Compass,
};

export default function HeroSection({
  locale,
  dict,
  pillars,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-forest pt-24 pb-8 sm:min-h-[94vh] sm:pt-36 sm:pb-10"
    >
      {/* Full-bleed continuous cinematic Ken Burns loop */}
      <HeroCinematicLoop />

      {/* Main luxury editorial hero copy */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="max-w-3xl">
          <div className="animate-fade-up inline-flex items-center gap-2 border-b border-gold/45 pb-2 sm:gap-2.5">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-gold" />
            <span className="text-[10px] font-medium tracking-[0.2em] text-sand uppercase sm:text-[11px] sm:tracking-[0.26em]">
              {dict.hero.eyebrow}
            </span>
          </div>

          <h1 className="animate-fade-up-delay-1 mt-5 font-serif text-3xl font-medium leading-[1.08] tracking-tight text-white sm:mt-7 sm:text-5xl md:text-6xl lg:text-7xl">
            {dict.hero.titleLine1}
            <span className="mt-1 block font-serif italic text-gold">
              {dict.hero.titleLine2}
            </span>
          </h1>

          <p className="animate-fade-up-delay-2 mt-5 max-w-xl text-sm leading-relaxed text-sand/90 sm:mt-7 sm:text-lg">
            {dict.hero.subtitle}
          </p>

          <div className="animate-fade-up-delay-2 mt-7 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Link
              href={`/${locale}/excursions`}
              className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-gold px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-forest shadow-xl shadow-black/25 transition hover:bg-gold-light sm:w-auto sm:px-8 sm:tracking-[0.18em]"
            >
              {dict.hero.primaryCta}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href={`/${locale}/our-story`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-sand/45 bg-white/5 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm transition hover:border-gold hover:bg-white/12 hover:text-gold sm:w-auto sm:px-8 sm:tracking-[0.18em]"
            >
              {dict.hero.secondaryCta}
            </Link>
          </div>
        </div>
      </div>

      {/* Editorial 4-pillar index bar linking directly to dedicated SEO pages */}
      <div className="relative z-10 mx-auto mt-6 w-full max-w-7xl px-4 sm:mt-10 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-gold/25 bg-forest-deep/85 p-2 shadow-2xl shadow-black/30 backdrop-blur-md sm:p-4">
          <div
            className={`grid grid-cols-1 divide-y divide-gold/15 sm:divide-y-0 lg:divide-x ${
              pillars.length === 3
                ? "sm:grid-cols-3 lg:grid-cols-3"
                : "sm:grid-cols-2 lg:grid-cols-4"
            }`}
          >
            {pillars.map((pillar) => {
              const Icon = pillarIcons[pillar.slug];
              return (
                <Link
                  key={pillar.slug}
                  href={`/${locale}/experiences/${pillar.slug}`}
                  className="group flex items-center gap-3 px-3 py-3 text-left transition hover:bg-white/[0.04] sm:gap-3.5 sm:px-4 sm:py-3.5"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-gold transition group-hover:bg-gold group-hover:text-forest sm:h-10 sm:w-10">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-serif text-base font-medium text-white group-hover:text-gold sm:text-lg">
                      {pillar.shortTitle}
                    </p>
                    <p className="truncate text-xs text-sand/70">
                      {pillar.subtitle}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-gold/60 transition group-hover:translate-x-0.5 group-hover:text-gold" />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
