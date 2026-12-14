import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Compass, HeartHandshake, Mountain } from "lucide-react";
import { getExcursions, getTestimonials } from "@/lib/excursionsRepo";
import {
  buildSeoAlternates,
  getDictionary,
  isValidLocale,
  localeMeta,
  type Locale,
} from "@/lib/i18n";
import PageHero from "@/components/PageHero";
import AmazighDivider from "@/components/AmazighDivider";
import FallbackImage from "@/components/FallbackImage";
import TestimonialsSection from "@/components/TestimonialsSection";
import LocalGuidesSection from "@/components/LocalGuidesSection";
import { getPublicGuides } from "@/lib/guidesAndDeparturesRepo";

export const revalidate = 300;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);

  return {
    title: dict.meta.storyTitle,
    description: dict.meta.storyDescription,
    alternates: buildSeoAlternates(locale, "/our-story"),
    openGraph: {
      title: dict.meta.storyTitle,
      description: dict.meta.storyDescription,
      locale: localeMeta[locale].ogLocale,
      type: "article",
      images: [
        {
          url: "/images/excursions/ait-bougmez-happy-valley-trek.jpg",
          width: 1200,
          height: 900,
        },
      ],
    },
  };
}

const valueIcons = [Mountain, HeartHandshake, Compass];

export default async function OurStoryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isValidLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;

  const dict = getDictionary(locale);
  const [excursions, testimonials, guides] = await Promise.all([
    getExcursions(locale),
    getTestimonials(locale),
    getPublicGuides(),
  ]);

  return (
    <>
      <PageHero
        eyebrow={dict.story.eyebrow}
        title={`${dict.story.headline} ${dict.story.subheadline}`}
        subtitle={dict.story.legacyBadge}
        reel="culture"
      />

      {/* Main Editorial Letter / Family Story */}
      <section className="bg-white py-14 sm:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark sm:tracking-[0.28em]">
              {dict.story.pullQuoteAuthor}
            </p>
            <h2 className="mt-4 font-serif text-3xl font-medium leading-tight text-forest sm:text-5xl">
              {dict.story.headline}
              <span className="mt-1 block italic text-forest-soft">
                {dict.story.subheadline}
              </span>
            </h2>
            <AmazighDivider className="my-7" />
          </div>

          <div className="mx-auto mt-8 max-w-3xl space-y-5 font-serif text-lg leading-relaxed text-forest/90 sm:mt-10 sm:space-y-6 sm:text-2xl sm:leading-relaxed">
            {dict.story.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? "first-letter:float-left first-letter:mr-2.5 first-letter:font-serif first-letter:text-5xl first-letter:leading-[0.85] first-letter:text-gold-dark sm:first-letter:mr-3 sm:first-letter:text-6xl"
                    : ""
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Closing Three-Line Family Motto */}
          <div className="mt-10 rounded-3xl border border-gold/40 bg-forest px-5 py-9 text-center text-white shadow-2xl shadow-forest/15 sm:mt-14 sm:px-14 sm:py-12">
            <AmazighDivider className="mb-6" />
            <div className="space-y-2 font-serif text-xl italic text-gold-light sm:text-4xl">
              {dict.story.closingMotto.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-sand/80 sm:tracking-[0.26em]">
              {dict.story.pullQuoteAuthor}
            </p>
          </div>
        </div>
      </section>

      {/* Aït Bougmez Valley Editorial Split */}
      <section className="border-y border-sand bg-sand-soft py-14 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-sand bg-white p-3 shadow-xl shadow-forest/5 sm:p-4">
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
            </div>

            <div className="lg:col-span-6 lg:pl-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-dark">
                Aït Bougmez · High Atlas
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-forest sm:text-4xl">
                {dict.story.valleyTitle}
              </h2>
              <AmazighDivider align="left" className="my-5" />
              <p className="text-base leading-relaxed text-muted">
                {dict.story.valleyCaption}
              </p>

              <div className="mt-8 space-y-5">
                {dict.story.values.map((val, idx) => {
                  const Icon = valueIcons[idx % valueIcons.length];
                  return (
                    <div
                      key={val.title}
                      className="flex items-start gap-4 rounded-2xl border border-sand bg-white p-5"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest/10 text-forest">
                        <Icon className="h-5 w-5 text-gold-dark" />
                      </span>
                      <div>
                        <h3 className="font-serif text-xl font-semibold text-forest">
                          {val.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted">
                          {val.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <LocalGuidesSection locale={locale} guides={guides} />
      <TestimonialsSection
        locale={locale}
        dict={dict}
        testimonials={testimonials}
        tripOptions={excursions.map((item) => ({
          slug: item.slug,
          title: item.title,
        }))}
      />

      {/* Warm CTA Banner */}
      <section className="bg-white py-14 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-medium text-forest sm:text-5xl">
            {dict.story.ctaTitle}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted">
            {dict.story.ctaSubtitle}
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Link
              href={`/${locale}/contact`}
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-forest px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold transition hover:bg-forest-deep sm:px-8 sm:tracking-[0.16em]"
            >
              {dict.story.ctaButton}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href={`/${locale}/excursions`}
              className="inline-flex items-center justify-center rounded-full border border-sand px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition hover:border-forest sm:tracking-[0.16em]"
            >
              {dict.hero.primaryCta}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
