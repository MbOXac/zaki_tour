"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, X } from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "@/data/siteConfig";
import type { Dictionary, Locale } from "@/lib/i18n";
import LanguageSwitcher from "@/components/LanguageSwitcher";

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
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? "border-b border-gold/20 bg-forest/95 py-2.5 shadow-lg shadow-black/15 backdrop-blur-md"
          : "bg-gradient-to-b from-forest/85 via-forest/40 to-transparent py-4"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href={`/${locale}`}
          className="group flex items-center gap-3 focus:outline-none"
          aria-label={siteConfig.name}
        >
          <div className="relative h-11 w-14 shrink-0 sm:h-12 sm:w-16">
            <Image
              src="/images/zaki-emblem.png"
              alt="Zaki Tours & Adventures"
              fill
              sizes="64px"
              className="object-contain transition-transform duration-300 group-hover:scale-105"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-xl font-semibold tracking-[0.16em] text-gold sm:text-2xl leading-none">
              ZAKI
            </span>
            <span className="mt-0.5 text-[10px] font-medium tracking-[0.22em] text-sand/90 uppercase">
              Tours &amp; Adventures
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {navItems.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-1 text-xs font-medium uppercase tracking-[0.18em] transition-colors ${
                  active ? "text-gold" : "text-white/90 hover:text-gold"
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-[1px] bg-gold" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher locale={locale} label={dict.nav.languageLabel} />
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-white/5 px-3.5 py-1.5 text-xs font-medium tracking-wide text-sand transition hover:border-gold hover:bg-gold/15 hover:text-white"
          >
            <MessageCircle className="h-3.5 w-3.5 text-gold" />
            {dict.nav.whatsapp}
          </a>
          <Link
            href={`/${locale}/contact`}
            className="inline-flex items-center rounded-full bg-gold px-5 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-forest shadow-md shadow-black/20 transition hover:bg-gold-light"
          >
            {dict.nav.planTrip}
          </Link>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher locale={locale} label={dict.nav.languageLabel} />
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 text-gold transition hover:bg-white/10"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      {menuOpen && (
        <div className="border-t border-gold/20 bg-forest px-6 pb-6 pt-4 lg:hidden">
          <nav className="flex flex-col gap-2">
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
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-gold/40 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-sand transition hover:bg-white/10"
            >
              <MessageCircle className="h-4 w-4 text-gold" />
              {dict.nav.whatsapp}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
