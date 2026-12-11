import { ExternalLink, Quote, ShieldCheck, Star } from "lucide-react";
import { getLocalizedExcursions } from "@/data/excursions";
import { siteConfig } from "@/data/siteConfig";
import type { TestimonialItem } from "@/data/testimonials";
import type { Dictionary, Locale } from "@/lib/i18n";
import AmazighDivider from "@/components/AmazighDivider";
import LeaveReviewModal from "@/components/LeaveReviewModal";

interface TestimonialsSectionProps {
  locale?: Locale;
  dict: Dictionary;
  testimonials: TestimonialItem[];
  tourOptions?: string[];
}

export default function TestimonialsSection({
  locale = "en",
  dict,
  testimonials,
  tourOptions,
}: TestimonialsSectionProps) {
  const options =
    tourOptions && tourOptions.length > 0
      ? tourOptions
      : getLocalizedExcursions(locale).map((e) => e.title);

  const avgRating =
    testimonials.length > 0
      ? (
          testimonials.reduce((sum, r) => sum + (Number(r.rating) || 5), 0) /
          testimonials.length
        ).toFixed(1)
      : "4.9";

  return (
    <section
      id="reviews"
      className="border-y border-sand bg-sand-soft py-14 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-dark">
            {dict.testimonials.eyebrow}
          </p>
          <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight text-forest sm:text-5xl">
            {dict.testimonials.title}
          </h2>
          <AmazighDivider className="my-6" />
          <p className="text-base leading-relaxed text-muted">
            {dict.testimonials.subtitle}
          </p>

          {/* Verified Direct Guest Rating Trust Pill + Leave a Review Trigger */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <div className="inline-flex flex-wrap items-center justify-center gap-2.5 rounded-full border border-gold/50 bg-white px-5 py-2 shadow-sm">
              <span className="flex items-center gap-0.5 text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-gold text-gold" />
                ))}
              </span>
              <span className="text-xs font-bold text-forest">
                {avgRating} / 5
              </span>
              <span className="h-3 w-[1px] bg-sand" aria-hidden="true" />
              <span className="inline-flex items-center gap-1 text-xs font-medium text-muted">
                <ShieldCheck className="h-3.5 w-3.5 text-gold-dark" />
                Aït Bougmez &amp; Marrakech · Verified Direct Guests
              </span>
            </div>

            <LeaveReviewModal locale={locale} tourOptions={options} />

            {siteConfig.tripadvisor && (
              <a
                href={siteConfig.tripadvisor}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-forest/20 bg-white px-4 py-2 text-xs font-semibold text-forest transition hover:border-gold hover:text-gold-dark"
              >
                TripAdvisor Reviews
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {testimonials.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-sand bg-white p-8 shadow-sm transition hover:border-gold/70 hover:shadow-lg hover:shadow-forest/5"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div
                    className="flex items-center gap-1 text-gold"
                    aria-label={`${review.rating} / 5`}
                  >
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-gold text-gold"
                      />
                    ))}
                  </div>
                  <Quote className="h-6 w-6 text-sand" />
                </div>

                <p className="mt-5 font-serif text-lg leading-relaxed text-forest/90">
                  “{review.quote}”
                </p>
              </div>

              <div className="mt-6 border-t border-sand-soft pt-4">
                <p className="font-serif text-lg font-semibold text-forest">
                  {review.author}
                </p>
                <p className="text-xs text-muted">
                  {review.country} · {review.dateLabel}
                </p>
                <p className="mt-2 inline-block rounded-full bg-sand-soft px-3 py-1 text-[11px] font-medium text-forest">
                  {review.tourTaken}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
