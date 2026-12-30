import Image from "next/image";
import { Globe, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import type { PublicGuide } from "@/lib/guidesAndDeparturesRepo";
import { getWhatsAppUrl } from "@/data/siteConfig";
import type { Locale } from "@/lib/i18n/config";
import { getGrowthDict } from "@/lib/i18n/growthFeatures";
import AmazighDivider from "@/components/AmazighDivider";
import TrackedWhatsAppLink from "@/components/TrackedWhatsAppLink";

interface LocalGuidesSectionProps {
  locale: Locale;
  guides: PublicGuide[];
}

export default function LocalGuidesSection({
  locale,
  guides,
}: LocalGuidesSectionProps) {
  const t = getGrowthDict(locale).guides;
  if (guides.length === 0) return null;

  return (
    <section className="border-t border-sand bg-white py-14 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-dark">
            <ShieldCheck className="h-3.5 w-3.5" />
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

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {guides.map((guide) => {
            const initials = guide.name
              .split(" ")
              .map((part) => part[0])
              .slice(0, 2)
              .join("")
              .toUpperCase();

            return (
              <article
                key={guide.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-sand bg-sand-soft/35 shadow-sm transition hover:border-gold/70 hover:shadow-xl hover:shadow-forest/10"
              >
                <div className="relative h-56 w-full overflow-hidden bg-forest">
                  {guide.photo ? (
                    <Image
                      src={guide.photo}
                      alt={guide.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-center"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-forest to-forest-deep font-serif text-5xl font-bold text-gold">
                      {initials}
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-forest/80 via-transparent to-transparent" />
                  <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1 rounded-full bg-forest/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold backdrop-blur-sm">
                    <ShieldCheck className="h-3 w-3" />
                    {t.verifiedBadge}
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                    <h3 className="font-serif text-2xl font-medium leading-tight">
                      {guide.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-gold-light">
                      {guide.role}
                    </p>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="space-y-2 text-xs text-forest/90">
                    <p className="flex items-center gap-2">
                      <Globe className="h-3.5 w-3.5 shrink-0 text-gold-dark" />
                      <span>
                        <strong className="text-forest">{t.languagesLabel}:</strong>{" "}
                        {guide.languages}
                      </span>
                    </p>
                    <p className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-dark" />
                      <span>
                        <strong className="text-forest">{t.regionLabel}:</strong>{" "}
                        {guide.region}
                      </span>
                    </p>
                  </div>

                  {guide.bio && (
                    <p className="mt-3 text-xs leading-relaxed text-muted">
                      {guide.bio}
                    </p>
                  )}

                  <div className="mt-auto pt-4">
                    <TrackedWhatsAppLink
                      source="our_story_guide"
                      tripTitle={guide.name}
                      href={getWhatsAppUrl(
                        `Salam Zaki Tours! I would love to plan a trip with ${guide.name} (${guide.region}).`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-sand bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition hover:border-forest hover:bg-forest hover:text-gold"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      {t.chatGuideCta}
                    </TrackedWhatsAppLink>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
