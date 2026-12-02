import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getExperiencePillars } from "@/data/excursions";
import { getGalleryItems } from "@/lib/galleryRepo";
import {
  buildSeoAlternates,
  getDictionary,
  isValidLocale,
  localeMeta,
  type Locale,
} from "@/lib/i18n";
import PageHero from "@/components/PageHero";
import GalleryClient from "@/components/GalleryClient";
import CustomTripBanner from "@/components/CustomTripBanner";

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
    title: dict.gallery.metaTitle,
    description: dict.gallery.metaDescription,
    alternates: buildSeoAlternates(locale, "/gallery"),
    openGraph: {
      title: dict.gallery.metaTitle,
      description: dict.gallery.metaDescription,
      locale: localeMeta[locale].ogLocale,
      type: "website",
      images: [
        {
          url: "/images/excursions/merzouga-erg-chebbi-luxury-camp.jpg",
          width: 1600,
          height: 1200,
        },
      ],
    },
  };
}

export default async function GalleryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isValidLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;

  const dict = getDictionary(locale);
  const pillars = getExperiencePillars(locale);
  const items = await getGalleryItems(locale);

  return (
    <>
      <PageHero
        eyebrow={dict.gallery.eyebrow}
        title={dict.gallery.title}
        subtitle={dict.gallery.subtitle}
        image="/images/gallery/high-atlas-ridge-panorama.jpg"
        imageAlt={dict.gallery.title}
      />

      <GalleryClient
        locale={locale}
        dict={dict}
        items={items}
        pillars={pillars}
      />

      <CustomTripBanner locale={locale} dict={dict} />
    </>
  );
}
