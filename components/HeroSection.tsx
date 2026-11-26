import Link from "next/link";
import { ArrowRight, Coffee, Compass, MapPin, Mountain, Sun } from "lucide-react";
import type { ExperienceCategorySlug, ExperiencePillar } from "@/data/excursions";
import type { Dictionary, Locale } from "@/lib/i18n";
import FallbackImage from "@/components/FallbackImage";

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
      className="relative flex min-h-[94vh] flex-col justify-between overflow-hidden bg-forest pt-28 pb-10 sm:pt-36"
    >
      {/* Full-bleed editorial background */}
      <div className="absolute inset-0">
        <FallbackImage
          src="/images/hero-atlas-sahara.jpg"
          alt="Golden hour over the High Atlas Mountains and Berber valleys in Morocco"
          fill
          priority
          sizes="100vw"
          className="animate-hero-zoom object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest/92 via-forest/65 to-forest/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/15 to-forest/60" />
      </div>

      {/* Main luxury editorial hero copy */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="animate-fade-up inline-flex items-center gap-2.5 border-b border-gold/45 pb-2">
            <MapPin className="h-3.5 w-3.5 text-gold" />
            <span className="text-[11px] font-medium tracking-[0.26em] text-sand uppercase">
              {dict.hero.eyebrow}
            </span>
          </div>

          <h1 className="animate-fade-up-delay-1 mt-7 font-serif text-4xl font-medium leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-7xl">
            {dict.hero.titleLine1}
            <span className="mt-1 block font-serif italic text-gold">
              {dict.hero.titleLine2}
            </span>
          </h1>

          <p className="animate-fade-up-delay-2 mt-7 max-w-xl text-base leading-relaxed text-sand/90 sm:text-lg">
            {dict.hero.subtitle}
          </p>

          <div className="animate-fade-up-delay-2 mt-10 flex flex-wrap items-center gap-4">
            <Link
              href={`/${locale}/excursions`}
              className="group inline-flex items-center gap-3 rounded-full bg-gold px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-forest shadow-xl shadow-black/25 transition hover:bg-gold-light"
            >
              {dict.hero.primaryCta}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href={`/${locale}/our-story`}
              className="inline-flex items-center gap-2 rounded-full border border-sand/45 bg-white/5 px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm transition hover:border-gold hover:bg-white/12 hover:text-gold"
            >
              {dict.hero.secondaryCta}
            </Link>
          </div>
        </div>
      </div>

      {/* Editorial 4-pillar index bar linking directly to dedicated SEO pages */}
      <div className="relative z-10 mx-auto mt-10 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-gold/25 bg-forest-deep/85 p-3 shadow-2xl shadow-black/30 backdrop-blur-md sm:p-4">
          <div className="grid grid-cols-1 divide-y divide-gold/15 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {pillars.map((pillar) => {
              const Icon = pillarIcons[pillar.slug];
              return (
                <Link
                  key={pillar.slug}
                  href={`/${locale}/experiences/${pillar.slug}`}
                  className="group flex items-center gap-3.5 px-4 py-3.5 text-left transition hover:bg-white/[0.04]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-gold transition group-hover:bg-gold group-hover:text-forest">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-serif text-lg font-medium text-white group-hover:text-gold">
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
