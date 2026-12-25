import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BedDouble,
  CheckCircle2,
  Clock,
  Compass,
  Info,
  MapPin,
  Mountain,
  Sun,
  Users,
  XCircle,
} from "lucide-react";
import {
  getAllExcursionSlugs,
  getExperiencePillars,
} from "@/data/excursions";
import { getExcursionBySlug, getExcursions } from "@/lib/excursionsRepo";
import {
  buildSeoAlternates,
  getDictionary,
  getSiteUrl,
  isValidLocale,
  localeMeta,
  locales,
  type Locale,
} from "@/lib/i18n";
import AmazighDivider from "@/components/AmazighDivider";
import FallbackImage from "@/components/FallbackImage";
import HeroCinematicLoop from "@/components/HeroCinematicLoop";
import InquirySection from "@/components/InquirySection";
import PriceDisplay from "@/components/PriceDisplay";
import GearChecklistDrawer from "@/components/GearChecklistDrawer";
import TripRouteVisualizer from "@/components/TripRouteVisualizer";
import TripStickyBookingCard from "@/components/TripStickyBookingCard";
import TripPhotoStrip, {
  type TripGalleryPhoto,
} from "@/components/TripPhotoStrip";
import { getDefaultGearChecklist } from "@/lib/readiness";
import { getExcursionCoverCaption, getLocalizedGallery } from "@/data/gallery";
import { getRouteWaypoints } from "@/data/routeProfiles";

export const revalidate = 300;

export function generateStaticParams() {
  const slugs = getAllExcursionSlugs();
  return locales.flatMap((locale) =>
    slugs.map((slug) => ({ locale, slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "en";
  const excursion = await getExcursionBySlug(slug, locale);

  if (!excursion) {
    return { title: "Zaki Tours & Adventures" };
  }

  return {
    title: `${excursion.title} | Zaki Tours & Adventures`,
    description: excursion.seoDescription,
    alternates: buildSeoAlternates(locale, `/excursions/${slug}`),
    openGraph: {
      title: excursion.title,
      description: excursion.seoDescription,
      locale: localeMeta[locale].ogLocale,
      type: "article",
      images: [{ url: excursion.image, width: 1200, height: 900 }],
    },
  };
}

export default async function ExcursionDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  if (!isValidLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;

  const [excursion, allExcursions] = await Promise.all([
    getExcursionBySlug(slug, locale),
    getExcursions(locale),
  ]);

  if (!excursion) notFound();

  const dict = getDictionary(locale);
  const pillars = getExperiencePillars(locale);
  const coverCaption = getExcursionCoverCaption(excursion.slug, locale);
  const routeWaypoints = getRouteWaypoints(excursion.slug, excursion.category);
  const localizedGallery = getLocalizedGallery(locale);
  const galleryByImage = new Map(
    localizedGallery.map((g) => [g.image, g])
  );
  const tripGalleryPhotos: TripGalleryPhoto[] = (excursion.galleryImages || [])
    .filter(Boolean)
    .map((src) => {
      const matched = galleryByImage.get(src);
      return {
        src,
        alt: matched?.description || matched?.title || excursion.title,
        title: matched?.title,
        caption: matched?.description,
      };
    });
  const related = allExcursions
    .filter((item) => item.slug !== excursion.slug)
    .slice(0, 3);

  const tripSchema = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: excursion.title,
    description: excursion.summary,
    touristType: excursion.groupType,
    image: `${getSiteUrl()}${excursion.image}`,
    offers: {
      "@type": "Offer",
      price: excursion.priceEur,
      priceCurrency: "EUR",
      availability: "https://schema.org/InStock",
      url: `${getSiteUrl()}/${locale}/excursions/${excursion.slug}`,
    },
  };

  const categoryReel =
    excursion.category === "desert-adventures"
      ? "desert"
      : excursion.category === "amazigh-culture"
        ? "culture"
        : excursion.category === "multiday-tours"
          ? "multiday"
          : "atlas";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(tripSchema) }}
      />

      {/* Editorial Trip Hero */}
      <section className="relative overflow-hidden bg-forest pt-24 pb-12 text-white sm:pt-40 sm:pb-24">
        <HeroCinematicLoop
          reel={categoryReel}
          leadImage={{ src: excursion.image, alt: excursion.title }}
          customScenes={
            tripGalleryPhotos.length > 0
              ? tripGalleryPhotos.map((p) => ({ src: p.src, alt: p.alt }))
              : undefined
          }
          overlayVariant="page"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link
            href={`/${locale}/excursions`}
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-sand/85 transition hover:text-gold"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {dict.excursionsSection.backToAll}
          </Link>

          <div className="mt-6 max-w-4xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold">
              {excursion.categoryLabel}
            </p>
            <h1 className="mt-3 font-serif text-3xl font-medium leading-tight text-white sm:text-5xl lg:text-6xl">
              {excursion.title}
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-sand/90 sm:mt-5 sm:text-lg">
              {excursion.summary}
            </p>

            {/* Mountain Readiness Badges & Gear Drawer Trigger */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-forest-deep/80 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-gold">
                <Compass className="h-3.5 w-3.5" />
                {dict.readiness.difficultyLabel}:{" "}
                {dict.readiness.levels[excursion.difficultyLevel] ||
                  excursion.difficulty}
              </span>
              {typeof excursion.maxAltitudeMeters === "number" &&
                excursion.maxAltitudeMeters > 0 && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-forest-deep/80 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-sand">
                    <Mountain className="h-3.5 w-3.5 text-gold" />
                    {dict.readiness.maxAltitudeLabel}:{" "}
                    {excursion.maxAltitudeMeters.toLocaleString("en-US")}m
                  </span>
                )}
              {excursion.bestSeasons.length > 0 && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-forest-deep/70 px-3.5 py-1.5 text-xs font-medium text-sand/90">
                  <Sun className="h-3.5 w-3.5 text-gold" />
                  {dict.readiness.bestSeasonsLabel}:{" "}
                  {excursion.bestSeasons
                    .map((s) => dict.readiness.seasons[s])
                    .join(" · ")}
                </span>
              )}
              <GearChecklistDrawer
                storageKey={excursion.slug}
                tripTitle={excursion.title}
                items={
                  excursion.gearChecklist && excursion.gearChecklist.length > 0
                    ? excursion.gearChecklist
                    : getDefaultGearChecklist(excursion.category, locale)
                }
                dict={dict}
              />
            </div>
          </div>

          {/* Quick Facts Strip */}
          <div
            className={`mt-10 grid grid-cols-2 gap-4 rounded-2xl border border-gold/25 bg-forest-deep/85 p-5 backdrop-blur-md ${
              excursion.overnightStyle
                ? "sm:grid-cols-3 lg:grid-cols-6"
                : "sm:grid-cols-5"
            }`}
          >
            <div>
              <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
                <Clock className="h-3.5 w-3.5 shrink-0" />
                {dict.excursionsSection.durationLabel}
              </p>
              <p className="mt-1.5 text-sm font-medium text-white">
                {excursion.duration}
              </p>
            </div>
            <div>
              <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                {dict.excursionsSection.locationLabel}
              </p>
              <p className="mt-1.5 text-sm font-medium text-white">
                {excursion.location}
              </p>
            </div>
            <div>
              <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
                <Users className="h-3.5 w-3.5 shrink-0" />
                {dict.excursionsSection.groupLabel}
              </p>
              <p className="mt-1.5 text-sm font-medium text-white">
                {excursion.groupType}
              </p>
            </div>
            <div>
              <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
                <Compass className="h-3.5 w-3.5 shrink-0" />
                {dict.excursionsSection.difficultyLabel}
              </p>
              <p className="mt-1.5 text-sm font-medium text-white">
                {dict.readiness.levels[excursion.difficultyLevel] ||
                  excursion.difficulty}
              </p>
            </div>
            {excursion.overnightStyle && (
              <div className="col-span-2 sm:col-span-1">
                <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
                  <BedDouble className="h-3.5 w-3.5 shrink-0" />
                  {dict.excursionsSection.overnightLabel}
                </p>
                <p className="mt-1.5 text-sm font-medium text-white">
                  {excursion.overnightStyle}
                </p>
              </div>
            )}
            <div
              className={`border-t border-gold/20 pt-3 ${
                excursion.overnightStyle
                  ? "col-span-2 sm:col-span-1 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-4"
                  : "col-span-2 sm:col-span-1 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-4"
              }`}
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
                {dict.excursionsSection.fromLabel}
              </p>
              <div className="mt-1">
                <PriceDisplay
                  amountEur={excursion.priceEur}
                  className="font-serif text-2xl font-bold text-white"
                  noteClassName="block text-[10px] font-normal text-sand/70 mt-0.5"
                  settledInEurLabel={dict.currency.settledInEur}
                  suffix={dict.excursionsSection.perGuest}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Body: Highlights, Itinerary & Inclusions */}
      <section className="bg-white py-12 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            {/* Left Main Narrative */}
            <div className="space-y-14 lg:col-span-7">
              <div>
                <h2 className="font-serif text-3xl font-medium text-forest">
                  {dict.excursionsSection.highlightsTitle}
                </h2>
                <AmazighDivider align="left" className="my-4" />
                <ul className="mt-6 space-y-3">
                  {excursion.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-3 text-base text-forest/90"
                    >
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-gold-dark" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <TripRouteVisualizer locale={locale} waypoints={routeWaypoints} />

              {tripGalleryPhotos.length > 0 && (
                <TripPhotoStrip locale={locale} photos={tripGalleryPhotos} />
              )}

              <div>
                <h2 className="font-serif text-3xl font-medium text-forest">
                  {dict.excursionsSection.itineraryTitle}
                </h2>
                <AmazighDivider align="left" className="my-4" />
                <div className="mt-6 space-y-6 border-l border-gold/50 pl-6">
                  {excursion.itinerary.map((stage) => (
                    <div key={stage.step} className="relative">
                      <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-gold" />
                      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                        {stage.step}
                      </p>
                      <h3 className="mt-1 font-serif text-2xl font-medium text-forest">
                        {stage.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {stage.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sticky Booking Calculator, Photo & Included/Excluded */}
            <div className="space-y-6 lg:col-span-5">
              <div className="lg:sticky lg:top-28 space-y-6">
                <TripStickyBookingCard
                  locale={locale}
                  dict={dict}
                  slug={excursion.slug}
                  title={excursion.title}
                  duration={excursion.duration}
                  basePriceEur={excursion.priceEur}
                  groupDiscountStepEur={excursion.groupDiscountStepEur}
                  soloSupplementEur={excursion.soloSupplementEur}
                />

                <figure className="rounded-3xl border border-sand bg-sand-soft p-3">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <FallbackImage
                    src={excursion.image}
                    alt={coverCaption || excursion.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                {coverCaption && (
                  <figcaption className="px-2 pt-2.5 pb-1 text-xs leading-relaxed text-muted">
                    {coverCaption}
                  </figcaption>
                )}
              </figure>

              <div className="rounded-2xl border border-sand bg-sand-soft/60 p-6">
                <h3 className="font-serif text-2xl font-medium text-forest">
                  {dict.excursionsSection.includedTitle}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {excursion.included.map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-2.5 text-sm text-forest/90"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>

                <h3 className="mt-7 border-t border-sand pt-6 font-serif text-2xl font-medium text-forest">
                  {dict.excursionsSection.excludedTitle}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {excursion.excluded.map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-2.5 text-sm text-muted"
                    >
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-muted/70" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {excursion.goodToKnow && excursion.goodToKnow.length > 0 && (
                <div className="rounded-2xl border border-gold/40 bg-forest/5 p-6">
                  <h3 className="flex items-center gap-2 font-serif text-2xl font-medium text-forest">
                    <Info className="h-5 w-5 text-gold-dark" />
                    {dict.excursionsSection.goodToKnowTitle}
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {excursion.goodToKnow.map((note) => (
                      <li
                        key={note}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-forest/90"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-dark" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pre-filled Inquiry Form */}
      <div
        id="trip-inquiry-section"
        className="scroll-mt-28 border-t border-sand bg-sand-soft/40 pb-20 lg:pb-0 print:hidden"
      >
        <InquirySection
          dict={dict}
          pillars={pillars}
          initialCategory={excursion.categoryLabel}
          initialExcursionTitle={`${excursion.title} (${excursion.duration})`}
          compact={true}
        />
      </div>

      {/* Related Excursions */}
      {related.length > 0 && (
        <section className="border-t border-sand bg-sand-soft py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center font-serif text-3xl font-medium text-forest">
              {dict.excursionsSection.relatedTitle}
            </h2>
            <AmazighDivider className="my-5" />
            <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/${locale}/excursions/${item.slug}`}
                  className="group overflow-hidden rounded-2xl border border-sand bg-white transition hover:-translate-y-1 hover:border-gold"
                >
                  <div className="relative h-48 w-full overflow-hidden bg-forest">
                    <FallbackImage
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-dark">
                      {item.duration}
                    </p>
                    <h3 className="mt-1.5 font-serif text-xl font-medium text-forest group-hover:text-gold-dark">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs text-muted line-clamp-2">
                      {item.summary}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
