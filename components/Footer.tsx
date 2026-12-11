import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { ExperiencePillar } from "@/data/excursions";
import { getLegalContent } from "@/data/legal";
import { getGmailUrl, getWhatsAppUrl, siteConfig } from "@/data/siteConfig";
import type { Dictionary, Locale } from "@/lib/i18n";
import { getGrowthDict } from "@/lib/i18n/growthFeatures";

interface FooterProps {
  locale: Locale;
  dict: Dictionary;
  pillars: ExperiencePillar[];
}

export default function Footer({ locale, dict, pillars }: FooterProps) {
  const year = new Date().getFullYear();
  const legal = getLegalContent(locale);
  const socialLinks = [
    { label: "Instagram", href: siteConfig.instagram },
    { label: "Facebook", href: siteConfig.facebook },
    { label: "TripAdvisor", href: siteConfig.tripadvisor },
  ].filter((item) => Boolean(item.href));

  return (
    <footer className="border-t border-gold/25 bg-forest text-sand">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Logo Column */}
          <div className="lg:col-span-4">
            <Link href={`/${locale}`} className="inline-block">
              <div className="relative h-40 w-36">
                <Image
                  src="/images/zaki-logo.png"
                  alt="Zaki Tours & Adventures"
                  fill
                  sizes="144px"
                  className="object-contain object-left"
                />
              </div>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-sand/80">
              {dict.footer.description}
            </p>
          </div>

          {/* Experiences Links */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
              {dict.footer.excursionsHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {pillars.map((pillar) => (
                <li key={pillar.slug}>
                  <Link
                    href={`/${locale}/experiences/${pillar.slug}`}
                    className="text-sand/80 transition hover:text-gold"
                  >
                    {pillar.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Site Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
              {dict.footer.exploreHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href={`/${locale}`}
                  className="text-sand/80 transition hover:text-gold"
                >
                  {dict.nav.home}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/excursions`}
                  className="text-sand/80 transition hover:text-gold"
                >
                  {dict.nav.excursions}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/custom-trip`}
                  className="text-sand/80 transition hover:text-gold"
                >
                  {dict.nav.customTrip}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/gallery`}
                  className="text-sand/80 transition hover:text-gold"
                >
                  {dict.nav.gallery}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/blog`}
                  className="text-sand/80 transition hover:text-gold"
                >
                  {getGrowthDict(locale).blog.navLabel}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/catalog`}
                  className="text-sand/80 transition hover:text-gold"
                >
                  {dict.catalog.downloadButton}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/our-story`}
                  className="text-sand/80 transition hover:text-gold"
                >
                  {dict.nav.ourStory}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/contact`}
                  className="text-sand/80 transition hover:text-gold"
                >
                  {dict.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
              {dict.footer.contactHeading}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-sand/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{dict.inquiry.basedInValue}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold" />
                <a
                  href={`tel:${siteConfig.phoneDisplay.replace(/\s+/g, "")}`}
                  className="transition hover:text-gold"
                >
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-gold" />
                <a
                  href={getGmailUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-gold"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex flex-wrap gap-2 pt-1">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-gold transition hover:bg-gold hover:text-forest"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  {dict.footer.whatsappConcierge}
                </a>
                <a
                  href={getGmailUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-gold transition hover:bg-gold hover:text-forest"
                >
                  <Mail className="h-3.5 w-3.5" />
                  {dict.footer.gmailConcierge}
                </a>
              </li>
              {socialLinks.length > 0 && (
                <li className="flex flex-wrap gap-2 pt-2">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-sand/25 bg-white/5 px-3 py-1.5 text-[11px] font-medium text-sand/85 transition hover:border-gold hover:text-gold"
                    >
                      {social.label}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ))}
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-gold/15 pt-8 text-xs text-sand/65 md:flex-row">
          <p>
            © {year} {siteConfig.name}. {dict.footer.rightsReserved}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href={`/${locale}/privacy`}
              className="transition hover:text-gold"
            >
              {legal.privacy.navLabel}
            </Link>
            <span className="text-gold/30" aria-hidden="true">
              ·
            </span>
            <Link
              href={`/${locale}/terms`}
              className="transition hover:text-gold"
            >
              {legal.terms.navLabel}
            </Link>
          </div>
          <p className="tracking-[0.2em] uppercase text-gold/80">
            {dict.footer.bottomTagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
