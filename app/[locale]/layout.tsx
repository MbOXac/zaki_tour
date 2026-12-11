import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { getExperiencePillars } from "@/data/excursions";
import { getConfiguredSocialUrls, siteConfig } from "@/data/siteConfig";
import {
  getDictionary,
  getSiteUrl,
  isValidLocale,
  locales,
  type Locale,
} from "@/lib/i18n";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import LocaleHtmlSync from "@/components/LocaleHtmlSync";
import { CurrencyProvider } from "@/context/CurrencyContext";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;

  if (!isValidLocale(rawLocale)) {
    notFound();
  }

  const locale: Locale = rawLocale;
  const dict = getDictionary(locale);
  const pillars = getExperiencePillars(locale);

  const socialUrls = getConfiguredSocialUrls();
  const agencySchema = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: siteConfig.name,
    url: `${getSiteUrl()}/${locale}`,
    email: siteConfig.email,
    telephone: siteConfig.phoneDisplay,
    description: dict.meta.homeDescription,
    areaServed: ["Morocco", "High Atlas", "Aït Bougmez", "Marrakech", "Sahara"],
    availableLanguage: ["English", "French", "German", "Spanish", "Chinese"],
    ...(socialUrls.length > 0 ? { sameAs: socialUrls } : {}),
  };

  return (
    <CurrencyProvider>
      <div className="relative flex min-h-screen flex-col overflow-x-clip">
        <LocaleHtmlSync locale={locale} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(agencySchema) }}
        />
        <Navbar locale={locale} dict={dict} />
        <main className="flex-1">{children}</main>
        <Footer locale={locale} dict={dict} pillars={pillars} />
        <FloatingWhatsApp dict={dict} />
      </div>
    </CurrencyProvider>
  );
}
