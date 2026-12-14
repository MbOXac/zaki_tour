import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import type { ExperiencePillar } from "@/data/excursions";
import type { Dictionary, Locale } from "@/lib/i18n";
import AmazighDivider from "@/components/AmazighDivider";
import FallbackImage from "@/components/FallbackImage";

interface ExperiencePillarsProps {
  locale: Locale;
  dict: Dictionary;
  pillars: ExperiencePillar[];
}

const romanNumerals = ["I", "II", "III", "IV"];

export default function ExperiencePillars({
  locale,
  dict,
  pillars,
}: ExperiencePillarsProps) {
  return (
    <section id="experiences" className="bg-white py-14 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-dark">
            {dict.pillarsSection.eyebrow}
          </p>
          <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight text-forest sm:text-5xl">
            {dict.pillarsSection.title}
          </h2>
          <AmazighDivider className="my-6" />
          <p className="text-base leading-relaxed text-muted sm:text-lg">
            {dict.pillarsSection.subtitle}
          </p>
        </div>

        <div
          className={`mt-10 grid grid-cols-1 gap-6 sm:mt-16 sm:gap-8 ${
            pillars.length === 3
              ? "md:grid-cols-3 lg:grid-cols-3"
              : "md:grid-cols-2 lg:grid-cols-4"
          }`}
        >
          {pillars.map((pillar, index) => (
            <Link
              key={pillar.slug}
              href={`/${locale}/experiences/${pillar.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-sand bg-sand-soft/45 transition duration-300 hover:-translate-y-1.5 hover:border-gold hover:shadow-2xl hover:shadow-forest/10"
            >
              {/* Tall editorial frame */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-forest sm:aspect-[4/5]">
                <FallbackImage
                  src={pillar.image}
                  alt={pillar.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/25 to-transparent" />
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="rounded-full border border-gold/40 bg-forest/80 px-3 py-1 text-[10px] font-medium tracking-[0.18em] text-gold uppercase backdrop-blur-sm">
                    {romanNumerals[index]} · {pillar.startingDuration}
                  </span>
                </div>
                <div className="absolute inset-x-5 bottom-5">
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-gold-light">
                    {pillar.subtitle}
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl font-medium leading-snug text-white">
                    {pillar.title}
                  </h3>
                </div>
              </div>

              {/* Editorial notes */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-sm leading-relaxed text-muted">
                    {pillar.description}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-sand pt-4">
                    {pillar.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs text-forest/90"
                      >
                        <Check className="h-3.5 w-3.5 shrink-0 text-gold-dark" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <span className="mt-6 inline-flex w-full items-center justify-between border-t border-sand pt-4 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition group-hover:text-gold-dark">
                  {dict.pillarsSection.exploreAction}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
