import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getExperiencePillars } from "@/data/excursions";
import { getExcursions } from "@/lib/excursionsRepo";
import {
  buildSeoAlternates,
  getDictionary,
  getSiteUrl,
  isValidLocale,
  localeMeta,
  locales,
  type Locale,
} from "@/lib/i18n";
import CatalogPrintClient from "@/components/CatalogPrintClient";

export const revalidate = 300;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);

  return {
    title: dict.catalog.metaTitle,
    description: dict.catalog.metaDescription,
    alternates: buildSeoAlternates(locale, "/catalog"),
    openGraph: {
      title: dict.catalog.metaTitle,
      description: dict.catalog.metaDescription,
      locale: localeMeta[locale].ogLocale,
      type: "website",
      images: [
        {
          url: "/images/gallery/mgoun-tarkeddit-base-camp-snow-peaks.jpg",
          width: 1200,
          height: 675,
        },
      ],
    },
  };
}

export default async function CatalogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isValidLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;

  const dict = getDictionary(locale);
  const pillars = getExperiencePillars(locale);
  const excursions = await getExcursions(locale);
  const siteUrl = getSiteUrl();

  return (
    <CatalogPrintClient
      locale={locale}
      dict={dict}
      excursions={excursions}
      pillars={pillars}
      siteUrl={siteUrl}
    />
  );
}
