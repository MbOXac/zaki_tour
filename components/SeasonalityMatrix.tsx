"use client";

import { useState } from "react";
import { Calendar, Sun } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { getGrowthDict } from "@/lib/i18n/growthFeatures";
import AmazighDivider from "@/components/AmazighDivider";

interface SeasonalityMatrixProps {
  locale: Locale;
}

export default function SeasonalityMatrix({ locale }: SeasonalityMatrixProps) {
  const t = getGrowthDict(locale).seasonality;
  const [selectedMonthIdx, setSelectedMonthIdx] = useState<number | null>(null);

  return (
    <section className="bg-white py-14 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-dark">
            <Sun className="h-3.5 w-3.5" />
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

        {/* Legend */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-xs">
          <span className="inline-flex items-center gap-2 font-medium text-forest">
            <span className="h-3.5 w-3.5 rounded-md bg-forest" />
            {t.legendBest}
          </span>
          <span className="inline-flex items-center gap-2 font-medium text-forest">
            <span className="h-3.5 w-3.5 rounded-md bg-gold/65" />
            {t.legendGood}
          </span>
          <span className="inline-flex items-center gap-2 font-medium text-muted">
            <span className="h-3.5 w-3.5 rounded-md border border-sand bg-sand-soft" />
            {t.legendOff}
          </span>
        </div>

        {/* Responsive Heatmap Table */}
        <div className="mt-7 overflow-x-auto rounded-3xl border border-sand bg-sand-soft/35 p-4 shadow-sm sm:p-6">
          <table className="w-full min-w-[680px] border-separate border-spacing-y-2 text-left">
            <thead>
              <tr>
                <th className="pr-4 pb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-gold-dark" />
                    Morocco Regions
                  </span>
                </th>
                {t.months.map((month, idx) => {
                  const isFocused = selectedMonthIdx === idx;
                  return (
                    <th key={month} className="px-1 pb-2 text-center">
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedMonthIdx((prev) =>
                            prev === idx ? null : idx
                          )
                        }
                        className={`w-full rounded-lg px-1.5 py-1 text-[11px] font-semibold uppercase tracking-wider transition ${
                          isFocused
                            ? "bg-forest text-gold"
                            : "text-forest/80 hover:bg-sand"
                        }`}
                      >
                        {month}
                      </button>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {t.rows.map((row) => (
                <tr key={row.id} className="bg-white">
                  <td className="rounded-l-2xl border-y border-l border-sand py-3.5 pr-4 pl-4">
                    <p className="font-serif text-base font-semibold text-forest sm:text-lg">
                      {row.region}
                    </p>
                    <p className="mt-0.5 text-[11px] text-muted">
                      {row.highlight}
                    </p>
                  </td>
                  {row.ratings.map((val, mIdx) => {
                    const isFocused = selectedMonthIdx === mIdx;
                    const cellColor =
                      val === 2
                        ? "bg-forest text-gold"
                        : val === 1
                          ? "bg-gold/55 text-forest"
                          : "bg-sand-soft text-muted/60";
                    return (
                      <td
                        key={`${row.id}-${mIdx}`}
                        className={`border-y border-sand px-1 py-3.5 text-center ${
                          mIdx === 11 ? "rounded-r-2xl border-r pr-3" : ""
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedMonthIdx((prev) =>
                              prev === mIdx ? null : mIdx
                            )
                          }
                          aria-label={`${row.region} — ${t.months[mIdx]}`}
                          className={`mx-auto flex h-8 w-8 items-center justify-center rounded-lg text-[10px] font-bold transition ${cellColor} ${
                            isFocused ? "ring-2 ring-gold-dark ring-offset-1" : ""
                          }`}
                        >
                          {val === 2 ? "★" : val === 1 ? "●" : "·"}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
