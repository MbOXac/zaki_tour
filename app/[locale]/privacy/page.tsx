import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { getLegalContent } from "@/data/legal";
import {
  buildSeoAlternates,
  isValidLocale,
  localeMeta,
  locales,
  type Locale,
} from "@/lib/i18n";
import PageHero from "@/components/PageHero";
import AmazighDivider from "@/components/AmazighDivider";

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
  const content = getLegalContent(locale).privacy;

  return {
    title: content.metaTitle,
    description: content.metaDescription,
    alternates: buildSeoAlternates(locale, "/privacy"),
    openGraph: {
      title: content.metaTitle,
      description: content.metaDescription,
      locale: localeMeta[locale].ogLocale,
      type: "website",
    },
  };
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isValidLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const bundle = getLegalContent(locale);
  const content = bundle.privacy;

  return (
    <>
      <PageHero
        eyebrow={content.eyebrow}
        title={content.title}
        subtitle={content.subtitle}
        reel="culture"
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-sand bg-sand-soft/70 px-5 py-3.5 text-xs text-forest">
            <span className="inline-flex items-center gap-2 font-semibold uppercase tracking-wider text-gold-dark">
              <ShieldCheck className="h-4 w-4" />
              {content.lastUpdatedLabel}: {content.lastUpdatedValue}
            </span>
            <Link
              href={`/${locale}/terms`}
              className="font-semibold text-forest underline decoration-gold/60 underline-offset-4 transition hover:text-gold-dark"
            >
              {bundle.terms.navLabel} →
            </Link>
          </div>

          <div className="mt-10 space-y-10">
            {content.sections.map((section) => (
              <article
                key={section.heading}
                className="border-b border-sand pb-8 last:border-b-0"
              >
                <h2 className="font-serif text-2xl font-medium text-forest sm:text-3xl">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-forest/85 sm:text-base">
                  {section.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-4 space-y-2.5 pl-1 text-sm leading-relaxed text-forest/85 sm:text-base">
                    {section.bullets.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-dark" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>

          <AmazighDivider className="my-10" />

          <div className="rounded-3xl border border-gold/40 bg-forest p-8 text-center text-white sm:p-10">
            <h3 className="font-serif text-2xl font-medium sm:text-3xl">
              {content.contactCtaTitle}
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-sand/85">
              {content.contactCtaBody}
            </p>
            <Link
              href={`/${locale}/contact`}
              className="mt-6 inline-flex items-center justify-center rounded-full bg-gold px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-forest transition hover:bg-gold-light"
            >
              {content.contactCtaButton}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
