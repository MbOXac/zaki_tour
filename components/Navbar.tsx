"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, Menu, MessageCircle, X } from "lucide-react";
import { getGmailUrl, getWhatsAppUrl, siteConfig } from "@/data/siteConfig";
import { trackWhatsAppClick } from "@/lib/analytics";
import type { Dictionary, Locale } from "@/lib/i18n";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import CurrencySwitcher from "@/components/CurrencySwitcher";

interface NavbarProps {
  locale: Locale;
  dict: Dictionary;
}

export default function Navbar({ locale, dict }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: dict.nav.home, href: `/${locale}` },
    { label: dict.nav.excursions, href: `/${locale}/excursions` },
    { label: dict.nav.customTrip, href: `/${locale}/custom-trip` },
    { label: dict.nav.gallery, href: `/${locale}/gallery` },
    { label: dict.nav.ourStory, href: `/${locale}/our-story` },
    { label: dict.nav.contact, href: `/${locale}/contact` },
  ];

  const isActive = (href: string) => {
    if (href === `/${locale}`) {
      return pathname === `/${locale}` || pathname === `/${locale}/`;
    }
    return pathname.startsWith(href);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 transition-all duration-300">
      {/* Tier 1: Slim Luxury Utility Bar (Desktop) */}
      <div
        className={`hidden border-b border-gold/15 transition-colors duration-300 lg:block ${
          scrolled
            ? "bg-forest-deep/95 backdrop-blur-md"
            : "bg-forest-deep/75 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Direct Concierge Links */}
          <div className="flex items-center gap-4 text-[11px] tracking-wide text-sand/85">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick("navbar_top")}
              className="inline-flex items-center gap-1.5 whitespace-nowrap transition hover:text-gold"
            >
              <MessageCircle className="h-3.5 w-3.5 text-gold" />
              <span>{siteConfig.phoneDisplay}</span>
            </a>
            <span className="h-3 w-[1px] bg-gold/25" aria-hidden="true" />
            <a
              href={getGmailUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 whitespace-nowrap transition hover:text-gold"
            >
              <Mail className="h-3.5 w-3.5 text-gold" />
              <span>{siteConfig.email}</span>
            </a>
          </div>

          {/* Regional & Currency Controls */}
          <div className="flex items-center gap-2">
            <CurrencySwitcher
              label={dict.nav.currencyLabel}
              variant="minimal"
            />
            <span className="h-3 w-[1px] bg-gold/25" aria-hidden="true" />
            <LanguageSwitcher
              locale={locale}
              label={dict.nav.languageLabel}
              variant="minimal"
            />
          </div>
        </div>
      </div>

      {/* Tier 2: Main Brand Navigation Bar */}
      <div
        className={`transition-all duration-300 ${
          scrolled || menuOpen
            ? "border-b border-gold/20 bg-forest/95 py-2 shadow-xl shadow-black/20 backdrop-blur-md sm:py-2.5"
            : "bg-gradient-to-b from-forest/90 via-forest/55 to-transparent py-2.5 sm:py-3.5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <Link
            href={`/${locale}`}
            className="group flex min-w-0 shrink-0 items-center gap-2 focus:outline-none sm:gap-3"
            aria-label={siteConfig.name}
          >
            <div className="relative h-9 w-11 shrink-0 sm:h-11 sm:w-14">
              <Image
                src="/images/zaki-emblem.png"
                alt="Zaki Tours & Adventures"
                fill
                sizes="(max-width: 640px) 44px, 56px"
                className="object-contain transition-transform duration-300 group-hover:scale-105"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg font-semibold leading-none tracking-[0.16em] text-gold sm:text-2xl sm:tracking-[0.18em]">
                ZAKI
              </span>
              <span className="mt-0.5 hidden whitespace-nowrap text-[9.5px] font-medium uppercase tracking-[0.2em] text-sand/90 sm:block">
                Tours &amp; Adventures
              </span>
            </div>
          </Link>

          {/* Desktop Navigation — Strictly Single-Line & Spacious */}
          <nav
            className="hidden items-center gap-5 xl:gap-7 lg:flex"
            aria-label="Main"
          >
            {navItems.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative whitespace-nowrap py-1.5 text-[11.5px] font-medium uppercase tracking-[0.17em] transition-colors ${
                    active ? "text-gold" : "text-white/90 hover:text-gold"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-gold transition-transform duration-300 ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Desktop Primary CTA */}
          <div className="hidden shrink-0 items-center lg:flex">
            <Link
              href={`/${locale}/contact`}
              className="inline-flex items-center whitespace-nowrap rounded-full bg-gold px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-forest shadow-md shadow-black/20 transition hover:bg-gold-light"
            >
              {dict.nav.planTrip}
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex shrink-0 items-center gap-1.5 lg:hidden">
            <CurrencySwitcher label={dict.nav.currencyLabel} />
            <LanguageSwitcher locale={locale} label={dict.nav.languageLabel} />
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/35 text-gold transition hover:bg-white/10"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? (
                <X className="h-4.5 w-4.5" />
              ) : (
                <Menu className="h-4.5 w-4.5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Slide-Down Drawer */}
      {menuOpen && (
        <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-gold/20 bg-forest px-5 pb-6 pt-4 shadow-2xl lg:hidden">
          <nav className="flex flex-col gap-1.5">
            {navItems.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-sm font-medium uppercase tracking-[0.16em] transition ${
                  isActive(link.href)
                    ? "bg-white/10 text-gold"
                    : "text-white/90 hover:bg-white/5 hover:text-gold"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-5 flex flex-col gap-3 border-t border-gold/20 pt-5 sm:flex-row">
            <Link
              href={`/${locale}/contact`}
              onClick={() => setMenuOpen(false)}
              className="flex-1 rounded-full bg-gold px-5 py-3 text-center text-xs font-semibold uppercase tracking-[0.14em] text-forest transition hover:bg-gold-light"
            >
              {dict.nav.planTrip}
            </Link>
            <div className="flex flex-1 gap-2.5">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick("navbar_mobile")}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-gold/40 px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-sand transition hover:bg-white/10"
              >
                <MessageCircle className="h-4 w-4 text-gold" />
                {dict.nav.whatsapp}
              </a>
              <a
                href={getGmailUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-gold/40 px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-sand transition hover:bg-white/10"
              >
                <Mail className="h-4 w-4 text-gold" />
                {dict.nav.gmail}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
