import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  buildSeoAlternates,
  getDictionary,
  isValidLocale,
  localeMeta,
  type Locale,
} from "@/lib/i18n";
import PageHero from "@/components/PageHero";
import CustomTripBuilder from "@/components/CustomTripBuilder";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);

  return {
    title: dict.customTrip.metaTitle,
    description: dict.customTrip.metaDescription,
    alternates: buildSeoAlternates(locale, "/custom-trip"),
    openGraph: {
      title: dict.customTrip.metaTitle,
      description: dict.customTrip.metaDescription,
      locale: localeMeta[locale].ogLocale,
      type: "website",
      images: [{ url: "/images/hero-atlas-sahara.jpg", width: 1200, height: 675 }],
    },
  };
}

export default async function CustomTripPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isValidLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dict = getDictionary(locale);

  return (
    <>
      <PageHero
        eyebrow={dict.customTrip.eyebrow}
        title={dict.customTrip.title}
        subtitle={dict.customTrip.subtitle}
        image="/images/hero-atlas-sahara.jpg"
        imageAlt={dict.customTrip.title}
      />
      <section className="bg-sand-soft/50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CustomTripBuilder dict={dict} />
        </div>
      </section>
    </>
  );
}
