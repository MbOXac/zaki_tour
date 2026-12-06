import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, Compass } from "lucide-react";
import { getAllBlogSlugs, getBlogPostBySlug } from "@/data/blogPosts";
import { getExperiencePillars } from "@/data/excursions";
import { getExcursionBySlug } from "@/lib/excursionsRepo";
import {
  buildSeoAlternates,
  getDictionary,
  getSiteUrl,
  isValidLocale,
  localeMeta,
  locales,
  type Locale,
} from "@/lib/i18n";
import { getGrowthDict } from "@/lib/i18n/growthFeatures";
import PageHero from "@/components/PageHero";
import AmazighDivider from "@/components/AmazighDivider";
import InquirySection from "@/components/InquirySection";

export const revalidate = 300;

export function generateStaticParams() {
  const slugs = getAllBlogSlugs();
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
  const post = getBlogPostBySlug(slug, locale);

  if (!post) {
    return { title: "Zaki Tours & Adventures" };
  }

  return {
    title: `${post.title} | Zaki Tours & Adventures`,
    description: post.excerpt,
    alternates: buildSeoAlternates(locale, `/blog/${slug}`),
    openGraph: {
      title: post.title,
      description: post.excerpt,
      locale: localeMeta[locale].ogLocale,
      type: "article",
      images: [{ url: post.image, width: 1200, height: 900 }],
    },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  if (!isValidLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;

  const post = getBlogPostBySlug(slug, locale);
  if (!post) notFound();

  const dict = getDictionary(locale);
  const bt = getGrowthDict(locale).blog;
  const pillars = getExperiencePillars(locale);
  const relatedTour = await getExcursionBySlug(post.relatedExcursionSlug, locale);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: `${getSiteUrl()}${post.image}`,
    datePublished: post.publishedAt,
    author: {
      "@type": "Organization",
      name: "Zaki Tours & Adventures",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <PageHero
        eyebrow={post.categoryLabel}
        title={post.title}
        subtitle={post.excerpt}
        image={post.image}
        imageAlt={post.title}
        reel={
          post.slug.includes("draa")
            ? "desert"
            : post.slug.includes("bougmez")
              ? "culture"
              : "atlas"
        }
      />

      <article className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sand pb-5 text-xs text-muted">
            <Link
              href={`/${locale}/blog`}
              className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-[0.16em] text-forest transition hover:text-gold-dark"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {bt.backToBlog}
            </Link>
            <span className="inline-flex items-center gap-1.5 font-medium text-forest">
              <Clock className="h-3.5 w-3.5 text-gold-dark" />
              {post.readingMinutes} {bt.minRead} · {post.publishedAt}
            </span>
          </div>

          <div className="mt-10 space-y-10">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-serif text-2xl font-medium text-forest sm:text-3xl">
                  {section.heading}
                </h2>
                <AmazighDivider align="left" className="my-3.5" />
                <p className="text-base leading-relaxed text-forest/90">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          {/* Related Excursion Spotlight Card */}
          {relatedTour && (
            <div className="mt-14 rounded-3xl border border-gold/40 bg-forest p-6 text-white shadow-xl sm:p-8">
              <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
                <Compass className="h-3.5 w-3.5" />
                {bt.relatedTripLabel}
              </p>
              <h3 className="mt-2 font-serif text-2xl font-medium sm:text-3xl">
                {relatedTour.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-sand/85">
                {relatedTour.summary}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={`/${locale}/excursions/${relatedTour.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition hover:bg-gold-light"
                >
                  {dict.excursionsSection.viewItinerary}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href={`/${locale}/custom-trip`}
                  className="inline-flex items-center gap-2 rounded-full border border-gold/45 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-sand transition hover:border-gold hover:bg-white/10"
                >
                  {bt.planSimilarCta}
                </Link>
              </div>
            </div>
          )}
        </div>
      </article>

      <div className="border-t border-sand bg-sand-soft/40">
        <InquirySection
          dict={dict}
          pillars={pillars}
          initialExcursionTitle={relatedTour?.title}
          compact={true}
        />
      </div>
    </>
  );
}
