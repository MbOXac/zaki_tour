import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getExperiencePillars } from "@/data/excursions";
import { getExcursions, getTestimonials } from "@/lib/excursionsRepo";
import {
  buildSeoAlternates,
  getDictionary,
  isValidLocale,
  localeMeta,
  type Locale,
} from "@/lib/i18n";
import HeroSection from "@/components/HeroSection";
import ExperiencePillars from "@/components/ExperiencePillars";
import ExcursionsShowcase from "@/components/ExcursionsShowcase";
import WhyZakiSection from "@/components/WhyZakiSection";
import StorySection from "@/components/StorySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CustomTripBanner from "@/components/CustomTripBanner";
import InquirySection from "@/components/InquirySection";
import SeasonalityMatrix from "@/components/SeasonalityMatrix";
import GroupDeparturesSection from "@/components/GroupDeparturesSection";
import FaqAccordion from "@/components/FaqAccordion";
import { getOpenDepartures } from "@/lib/guidesAndDeparturesRepo";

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
    title: dict.meta.homeTitle,
    description: dict.meta.homeDescription,
    alternates: buildSeoAlternates(locale, ""),
    openGraph: {
      title: dict.meta.homeTitle,
      description: dict.meta.homeDescription,
      locale: localeMeta[locale].ogLocale,
      type: "website",
      images: [{ url: "/images/hero-atlas-sahara.jpg", width: 1200, height: 675 }],
    },
  };
}

export default async function LocalizedHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isValidLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;

  const dict = getDictionary(locale);
  const pillars = getExperiencePillars(locale);
  const [excursions, testimonials, departures] = await Promise.all([
    getExcursions(locale),
    getTestimonials(locale),
    getOpenDepartures(),
  ]);

  // Pick the single best flagship trip for each of the 3 services on the Home page
  const preferredSlugsByPillar: Record<string, string[]> = {
    "atlas-hiking": [
      "mgoun-summit-4-day-trek",
      "mgoun-rose-valley-5-day-trek",
      "mgoun-valley-and-gorges-8-day-trek",
      "ait-bougmez-happy-valley-trek",
    ],
    "desert-adventures": [
      "merzouga-erg-chebbi-luxury-camp",
      "draa-valley-5-day-sahara-trek",
      "draa-valley-dunes-oasis",
    ],
    "multiday-tours": [
      "essaouira-atlantic-coast-ramparts-trek",
      "marrakech-high-atlas-8-day-mountain-biking",
      "marrakech-kasbahs-dades-sahara-4-days",
      "grand-morocco-private-expedition-8-days",
    ],
  };

  const homeSignatureTrips = pillars
    .map((pillar) => {
      const inCategory = excursions.filter(
        (item) => item.category === pillar.slug
      );
      if (inCategory.length === 0) return null;
      const preferredSlugs = preferredSlugsByPillar[pillar.slug] || [];
      for (const slug of preferredSlugs) {
        const match = inCategory.find((item) => item.slug === slug);
        if (match) return match;
      }
      return inCategory.find((item) => item.featured) || inCategory[0];
    })
    .filter((item): item is NonNullable<typeof item> => item !== null)
    .slice(0, 3);

  return (
    <>
      <HeroSection locale={locale} dict={dict} pillars={pillars} />
      <ExperiencePillars locale={locale} dict={dict} pillars={pillars} />
      <ExcursionsShowcase
        locale={locale}
        dict={dict}
        excursions={
          homeSignatureTrips.length > 0
            ? homeSignatureTrips
            : excursions.slice(0, 3)
        }
        pillars={pillars}
        showFilters={false}
        showViewAllButton={true}
      />
      <CustomTripBanner locale={locale} dict={dict} />
      <SeasonalityMatrix locale={locale} />
      <GroupDeparturesSection
        locale={locale}
        dict={dict}
        departures={departures}
      />
      <WhyZakiSection dict={dict} />
      <StorySection locale={locale} dict={dict} />
      <TestimonialsSection
        locale={locale}
        dict={dict}
        testimonials={testimonials}
        tripOptions={excursions.map((item) => ({
          slug: item.slug,
          title: item.title,
        }))}
      />
      <FaqAccordion locale={locale} />
      <InquirySection dict={dict} pillars={pillars} />
    </>
  );
}
