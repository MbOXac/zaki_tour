"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { getGrowthDict } from "@/lib/i18n/growthFeatures";
import AmazighDivider from "@/components/AmazighDivider";

interface FaqAccordionProps {
  locale: Locale;
  includeSchema?: boolean;
  compact?: boolean;
}

export default function FaqAccordion({
  locale,
  includeSchema = true,
  compact = false,
}: FaqAccordionProps) {
  const t = getGrowthDict(locale).faq;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <section
      className={`border-t border-sand bg-sand-soft/60 ${
        compact ? "py-12 sm:py-16" : "py-14 sm:py-24"
      } print:hidden`}
    >
      {includeSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-dark">
            <HelpCircle className="h-3.5 w-3.5" />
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

        <div className="mt-10 space-y-3">
          {t.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className={`overflow-hidden rounded-2xl border bg-white transition ${
                  isOpen
                    ? "border-gold/70 shadow-md shadow-forest/5"
                    : "border-sand hover:border-gold/50"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <span className="font-serif text-lg font-medium leading-snug text-forest sm:text-xl">
                    {item.q}
                  </span>
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition ${
                      isOpen
                        ? "rotate-180 border-forest bg-forest text-gold"
                        : "border-sand bg-sand-soft text-forest"
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>
                {isOpen && (
                  <div className="border-t border-sand-soft px-5 pt-3 pb-5 text-sm leading-relaxed text-muted sm:px-6">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
