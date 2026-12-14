import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getExperiencePillars } from "@/data/excursions";
import { getExcursions } from "@/lib/excursionsRepo";
import {
  buildSeoAlternates,
  getDictionary,
  isValidLocale,
  localeMeta,
  type Locale,
} from "@/lib/i18n";
import PageHero from "@/components/PageHero";
import ExcursionsShowcase from "@/components/ExcursionsShowcase";
import CustomTripBanner from "@/components/CustomTripBanner";
import InquirySection from "@/components/InquirySection";
import GroupDeparturesSection from "@/components/GroupDeparturesSection";
import SeasonalityMatrix from "@/components/SeasonalityMatrix";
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
    title: dict.meta.excursionsTitle,
    description: dict.meta.excursionsDescription,
    alternates: buildSeoAlternates(locale, "/excursions"),
    openGraph: {
      title: dict.meta.excursionsTitle,
      description: dict.meta.excursionsDescription,
      locale: localeMeta[locale].ogLocale,
      type: "website",
      images: [
        {
          url: "/images/gallery/mgoun-tarkeddit-base-camp-snow-peaks.jpg",
          width: 1280,
          height: 960,
        },
      ],
    },
  };
}

export default async function ExcursionsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isValidLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;

  const dict = getDictionary(locale);
  const pillars = getExperiencePillars(locale);
  const [excursions, departures] = await Promise.all([
    getExcursions(locale),
    getOpenDepartures(),
  ]);

  return (
    <>
      <PageHero
        eyebrow={dict.excursionsSection.eyebrow}
        title={dict.excursionsSection.title}
        subtitle={dict.excursionsSection.subtitle}
        reel="atlas"
      />
      <ExcursionsShowcase
        locale={locale}
        dict={dict}
        excursions={excursions}
        pillars={pillars}
        showFilters={true}
        hideHeader={true}
      />
      <GroupDeparturesSection
        locale={locale}
        dict={dict}
        departures={departures}
      />
      <SeasonalityMatrix locale={locale} />
      <CustomTripBanner locale={locale} dict={dict} />
      <InquirySection dict={dict} pillars={pillars} />
    </>
  );
}
