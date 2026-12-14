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

  const featuredList = excursions.filter((item) => item.featured).slice(0, 24);

  return (
    <>
      <HeroSection locale={locale} dict={dict} pillars={pillars} />
      <ExperiencePillars locale={locale} dict={dict} pillars={pillars} />
      <ExcursionsShowcase
        locale={locale}
        dict={dict}
        excursions={featuredList.length > 0 ? featuredList : excursions}
        pillars={pillars}
        showFilters={true}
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
