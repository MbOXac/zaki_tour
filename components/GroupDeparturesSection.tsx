import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Users,
} from "lucide-react";
import type { GroupDeparture } from "@/lib/guidesAndDeparturesRepo";
import type { Dictionary, Locale } from "@/lib/i18n";
import { getGrowthDict } from "@/lib/i18n/growthFeatures";
import AmazighDivider from "@/components/AmazighDivider";
import PriceDisplay from "@/components/PriceDisplay";

interface GroupDeparturesSectionProps {
  locale: Locale;
  dict: Dictionary;
  departures: GroupDeparture[];
}

function formatDateRange(start: string, end: string, locale: Locale): string {
  const map: Record<Locale, string> = {
    en: "en-US",
    fr: "fr-FR",
    de: "de-DE",
    es: "es-ES",
    zh: "zh-CN",
  };
  const fmt = (iso: string) => {
    const parsed = new Date(`${iso}T00:00:00`);
    if (Number.isNaN(parsed.getTime())) return iso;
    return parsed.toLocaleDateString(map[locale] || "en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };
  return end ? `${fmt(start)} → ${fmt(end)}` : fmt(start);
}

export default function GroupDeparturesSection({
  locale,
  dict,
  departures,
}: GroupDeparturesSectionProps) {
  const t = getGrowthDict(locale).departures;
  if (departures.length === 0) return null;

  return (
    <section className="border-t border-sand bg-sand-soft/60 py-14 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-dark">
            <Users className="h-3.5 w-3.5" />
            {t.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-forest sm:text-5xl">
            {t.title}
          </h2>
          <AmazighDivider className="my-5" />
          <p className="max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            {t.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          {departures.map((dep) => {
            const isFull = dep.spotsLeft <= 0;
            return (
              <div
                key={dep.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-sand bg-white p-5 shadow-sm transition hover:border-gold/70 hover:shadow-lg hover:shadow-forest/5 sm:p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-dark">
                      <Calendar className="h-3.5 w-3.5" />
                      {formatDateRange(dep.startDate, dep.endDate, locale)}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {dep.guaranteed && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-800">
                          <CheckCircle2 className="h-3 w-3" />
                          {t.guaranteedBadge}
                        </span>
                      )}
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                          isFull
                            ? "bg-neutral-100 text-neutral-500"
                            : "bg-forest/10 text-forest"
                        }`}
                      >
                        {isFull
                          ? t.soldOutBadge
                          : `${dep.spotsLeft} ${t.spotsLeftSuffix}`}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-2.5 font-serif text-2xl font-medium text-forest">
                    <Link
                      href={`/${locale}/excursions/${dep.excursionSlug}`}
                      className="transition hover:text-gold-dark"
                    >
                      {dep.excursionTitle}
                    </Link>
                  </h3>
                  {dep.notes && (
                    <p className="mt-1 text-xs text-muted">{dep.notes}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-sand pt-4">
                  <div>
                    <PriceDisplay
                      amountEur={dep.priceEur}
                      className="font-serif text-2xl font-bold text-forest"
                      settledInEurLabel={dict.currency.settledInEur}
                      suffix={` / ${t.perPersonLabel}`}
                    />
                  </div>
                  <Link
                    href={`/${locale}/contact?tour=${encodeURIComponent(
                      dep.excursionSlug
                    )}`}
                    className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                      isFull
                        ? "pointer-events-none border border-sand bg-sand-soft text-muted"
                        : "bg-forest text-gold hover:bg-forest-deep"
                    }`}
                  >
                    {t.joinCta}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-center text-xs text-muted">
          <span>{t.customDateNote}</span>
          <Link
            href={`/${locale}/custom-trip`}
            className="inline-flex items-center gap-1 font-semibold uppercase tracking-wider text-forest underline decoration-gold underline-offset-4 hover:text-gold-dark"
          >
            {t.customDateCta}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
