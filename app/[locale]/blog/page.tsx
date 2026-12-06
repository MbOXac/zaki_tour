import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { getBlogPosts } from "@/data/blogPosts";
import {
  buildSeoAlternates,
  getDictionary,
  isValidLocale,
  localeMeta,
  locales,
  type Locale,
} from "@/lib/i18n";
import { getGrowthDict } from "@/lib/i18n/growthFeatures";
import PageHero from "@/components/PageHero";
import FallbackImage from "@/components/FallbackImage";
import CustomTripBanner from "@/components/CustomTripBanner";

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
  const bt = getGrowthDict(locale).blog;

  return {
    title: bt.metaTitle,
    description: bt.metaDescription,
    alternates: buildSeoAlternates(locale, "/blog"),
    openGraph: {
      title: bt.metaTitle,
      description: bt.metaDescription,
      locale: localeMeta[locale].ogLocale,
      type: "website",
      images: [{ url: "/images/excursions/mgoun-7-day-trek.jpg", width: 1200, height: 900 }],
    },
  };
}

export default async function BlogIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isValidLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;

  const dict = getDictionary(locale);
  const bt = getGrowthDict(locale).blog;
  const posts = getBlogPosts(locale);

  return (
    <>
      <PageHero
        eyebrow={bt.eyebrow}
        title={bt.title}
        subtitle={bt.subtitle}
        reel="gallery"
      />

      <section className="bg-sand-soft/50 py-14 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <article
                key={post.slug}
                className="group flex flex-col overflow-hidden rounded-3xl border border-sand bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-gold/70 hover:shadow-xl hover:shadow-forest/10"
              >
                <Link
                  href={`/${locale}/blog/${post.slug}`}
                  className="relative block h-56 w-full overflow-hidden bg-forest"
                >
                  <FallbackImage
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest/75 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 rounded-full bg-forest/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold backdrop-blur-sm">
                    {post.categoryLabel}
                  </span>
                </Link>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-3 text-xs text-muted">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-gold-dark" />
                      {post.readingMinutes} {bt.minRead}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <BookOpen className="h-3.5 w-3.5 text-gold-dark" />
                      {post.publishedAt}
                    </span>
                  </div>

                  <h2 className="mt-3 font-serif text-2xl font-medium leading-snug text-forest">
                    <Link
                      href={`/${locale}/blog/${post.slug}`}
                      className="transition hover:text-gold-dark"
                    >
                      {post.title}
                    </Link>
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {post.excerpt}
                  </p>

                  <div className="mt-auto pt-6">
                    <Link
                      href={`/${locale}/blog/${post.slug}`}
                      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition hover:text-gold-dark"
                    >
                      {bt.readArticle}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CustomTripBanner locale={locale} dict={dict} />
    </>
  );
}
