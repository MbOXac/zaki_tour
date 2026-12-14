import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Dictionary, Locale } from "@/lib/i18n";
import AmazighDivider from "@/components/AmazighDivider";
import FallbackImage from "@/components/FallbackImage";

interface StorySectionProps {
  locale: Locale;
  dict: Dictionary;
}

export default function StorySection({ locale, dict }: StorySectionProps) {
  return (
    <section id="story" className="overflow-x-clip bg-white py-14 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Editorial framed photography */}
          <div className="relative lg:col-span-6">
            <div className="rounded-3xl border border-sand bg-sand-soft p-3 shadow-2xl shadow-forest/10 sm:p-4">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <FallbackImage
                  src="/images/gallery/atlas-guide-scouting-binoculars.jpg"
                  alt="Zaki Tours local High Atlas guide in a blue turban scouting mountain trails with binoculars"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-[50%_20%]"
                />
              </div>
            </div>

            {/* Tribute pull-quote card */}
            <div className="mt-5 rounded-2xl border border-gold/35 bg-forest p-5 text-white shadow-xl sm:p-6 lg:absolute lg:-right-6 lg:-bottom-8 lg:mt-0 lg:max-w-sm">
              <p className="font-serif text-xl italic leading-snug text-gold-light">
                “{dict.story.pullQuote}”
              </p>
              <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.18em] text-sand/80">
                {dict.story.pullQuoteAuthor}
              </p>
            </div>
          </div>

          {/* Warm family legacy narrative */}
          <div className="lg:col-span-6 lg:pl-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-dark">
              {dict.story.eyebrow}
            </p>
            <h2 className="mt-4 font-serif text-3xl font-medium leading-tight text-forest sm:text-5xl">
              {dict.story.headline}
              <span className="mt-1 block italic text-forest-soft">
                {dict.story.subheadline}
              </span>
            </h2>
            <AmazighDivider align="left" className="my-6" />

            <div className="space-y-4 text-base leading-relaxed text-muted">
              {dict.story.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-sand pt-6">
              <Link
                href={`/${locale}/our-story`}
                className="group inline-flex items-center gap-2.5 rounded-full bg-forest px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold transition hover:bg-forest-deep"
              >
                {dict.story.readFullStory}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href={`/${locale}/contact`}
                className="inline-flex items-center rounded-full border border-sand px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition hover:border-forest"
              >
                {dict.nav.planTrip}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
