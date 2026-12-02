import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import type { Dictionary, Locale } from "@/lib/i18n";

interface CustomTripBannerProps {
  locale: Locale;
  dict: Dictionary;
}

export default function CustomTripBanner({
  locale,
  dict,
}: CustomTripBannerProps) {
  const t = dict.customTrip;

  return (
    <section className="bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-gold/40 bg-forest px-6 py-10 text-white shadow-2xl shadow-forest/15 sm:px-12 sm:py-14">
          <div className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-gold/15 blur-3xl" />
          <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-gold">
                <Compass className="h-4 w-4" />
                {t.bannerEyebrow}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-white sm:text-4xl">
                {t.bannerTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-sand/85 sm:text-base">
                {t.bannerSubtitle}
              </p>
            </div>

            <Link
              href={`/${locale}/custom-trip`}
              className="group inline-flex shrink-0 items-center gap-2.5 rounded-full bg-gold px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-forest shadow-lg shadow-black/25 transition hover:bg-gold-light"
            >
              {t.bannerCta}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
