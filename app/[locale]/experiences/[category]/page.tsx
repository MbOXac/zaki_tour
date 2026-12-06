import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import {
  experienceCategorySlugs,
  getExperiencePillarBySlug,
  getExperiencePillars,
  isValidCategorySlug,
} from "@/data/excursions";
import { getExcursions } from "@/lib/excursionsRepo";
import {
  buildSeoAlternates,
  getDictionary,
  isValidLocale,
  localeMeta,
  locales,
  type Locale,
} from "@/lib/i18n";
import PageHero from "@/components/PageHero";
import ExcursionsShowcase from "@/components/ExcursionsShowcase";
import InquirySection from "@/components/InquirySection";

export const revalidate = 300;

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    experienceCategorySlugs.map((category) => ({ locale, category }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; category: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, category } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "en";

  if (!isValidCategorySlug(category)) {
    return { title: "Zaki Tours & Adventures" };
  }

  const pillar = getExperiencePillarBySlug(category, locale);

  return {
    title: `${pillar.title} | Zaki Tours & Adventures`,
    description: pillar.seoDescription,
    alternates: buildSeoAlternates(locale, `/experiences/${category}`),
    openGraph: {
      title: pillar.title,
      description: pillar.seoDescription,
      locale: localeMeta[locale].ogLocale,
      type: "website",
      images: [{ url: pillar.image, width: 1200, height: 900 }],
    },
  };
}

export default async function ExperienceCategoryPage({
  params,
}: {
  params: Promise<{ locale: string; category: string }>;
}) {
  const { locale: rawLocale, category } = await params;
  if (!isValidLocale(rawLocale) || !isValidCategorySlug(category)) {
    notFound();
  }

  const locale: Locale = rawLocale;
  const dict = getDictionary(locale);
  const pillars = getExperiencePillars(locale);
  const pillar = getExperiencePillarBySlug(category, locale);
  const allExcursions = await getExcursions(locale);
  const matchingExcursions = allExcursions.filter(
    (item) => item.category === category
  );

  const reelByCategory = {
    "atlas-hiking": "atlas",
    "desert-adventures": "desert",
    "amazigh-culture": "culture",
    "multiday-tours": "multiday",
  } as const;

  return (
    <>
      <PageHero
        eyebrow={pillar.subtitle}
        title={pillar.title}
        subtitle={pillar.description}
        image={pillar.image}
        imageAlt={pillar.title}
        reel={reelByCategory[category]}
      />

      {/* Pillar Highlights Strip */}
      <section className="border-b border-sand bg-white py-7 sm:py-10">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-2.5 px-4 sm:gap-4 sm:px-6 lg:px-8">
          {pillar.highlights.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-2 rounded-full border border-sand bg-sand-soft px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-forest sm:px-5 sm:py-2.5 sm:text-xs sm:tracking-[0.14em]"
            >
              <Check className="h-3.5 w-3.5 shrink-0 text-gold-dark" />
              {item}
            </span>
          ))}
        </div>
      </section>

      <ExcursionsShowcase
        locale={locale}
        dict={dict}
        excursions={matchingExcursions.length > 0 ? matchingExcursions : allExcursions}
        pillars={pillars}
        showFilters={false}
        showViewAllButton={true}
        hideHeader={true}
      />

      <InquirySection
        dict={dict}
        pillars={pillars}
        initialCategory={pillar.title}
      />
    </>
  );
}
