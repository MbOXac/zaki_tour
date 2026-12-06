import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getExperiencePillars } from "@/data/excursions";
import { getExcursionBySlug } from "@/lib/excursionsRepo";
import {
  buildSeoAlternates,
  getDictionary,
  isValidLocale,
  localeMeta,
  type Locale,
} from "@/lib/i18n";
import PageHero from "@/components/PageHero";
import InquirySection from "@/components/InquirySection";
import FaqAccordion from "@/components/FaqAccordion";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);

  return {
    title: dict.meta.contactTitle,
    description: dict.meta.contactDescription,
    alternates: buildSeoAlternates(locale, "/contact"),
    openGraph: {
      title: dict.meta.contactTitle,
      description: dict.meta.contactDescription,
      locale: localeMeta[locale].ogLocale,
      type: "website",
    },
  };
}

export default async function ContactPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ tour?: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isValidLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;

  const { tour } = await searchParams;
  const dict = getDictionary(locale);
  const pillars = getExperiencePillars(locale);
  const preselected = tour ? await getExcursionBySlug(tour, locale) : null;

  return (
    <>
      <PageHero
        eyebrow={dict.inquiry.eyebrow}
        title={dict.inquiry.title}
        subtitle={dict.inquiry.subtitle}
        reel="desert"
      />

      <InquirySection
        dict={dict}
        pillars={pillars}
        initialCategory={preselected?.categoryLabel}
        initialExcursionTitle={
          preselected ? `${preselected.title} (${preselected.duration})` : undefined
        }
        compact={true}
      />

      <FaqAccordion locale={locale} compact={true} />
    </>
  );
}
