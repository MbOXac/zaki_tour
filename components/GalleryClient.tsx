"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  MapPin,
  X,
} from "lucide-react";
import type { ExperienceCategorySlug, ExperiencePillar } from "@/data/excursions";
import type { GalleryItem } from "@/data/gallery";
import type { Dictionary, Locale } from "@/lib/i18n";

interface GalleryClientProps {
  locale: Locale;
  dict: Dictionary;
  items: GalleryItem[];
  pillars: ExperiencePillar[];
}

export default function GalleryClient({
  locale,
  dict,
  items,
  pillars,
}: GalleryClientProps) {
  const t = dict.gallery;
  const [activeCategory, setActiveCategory] = useState<
    "all" | ExperienceCategorySlug
  >("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () =>
      activeCategory === "all"
        ? items
        : items.filter((item) => item.category === activeCategory),
    [items, activeCategory]
  );

  const categoryLabels = useMemo(() => {
    const map = new Map<string, string>();
    for (const pillar of pillars) {
      map.set(pillar.slug, pillar.shortTitle);
    }
    return map;
  }, [pillars]);

  const activePhoto =
    lightboxIndex !== null && lightboxIndex >= 0 && lightboxIndex < filtered.length
      ? filtered[lightboxIndex]
      : null;

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filtered.length === 0) return null;
      return (prev - 1 + filtered.length) % filtered.length;
    });
  }, [filtered.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filtered.length === 0) return null;
      return (prev + 1) % filtered.length;
    });
  }, [filtered.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  return (
    <section className="bg-sand-soft/50 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Category Filter Tabs */}
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div
            className="flex flex-wrap items-center justify-center gap-2 sm:justify-start"
            role="tablist"
            aria-label="Filter gallery by experience"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === "all"}
              onClick={() => {
                setActiveCategory("all");
                setLightboxIndex(null);
              }}
              className={`rounded-full px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.14em] ${
                activeCategory === "all"
                  ? "bg-forest text-gold shadow-md shadow-forest/15"
                  : "border border-sand bg-white text-forest/85 hover:border-gold hover:text-forest"
              }`}
            >
              {t.allFilter} ({items.length})
            </button>

            {pillars.map((pillar) => {
              const count = items.filter((i) => i.category === pillar.slug).length;
              const selected = activeCategory === pillar.slug;
              return (
                <button
                  key={pillar.slug}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setActiveCategory(pillar.slug);
                    setLightboxIndex(null);
                  }}
                  className={`rounded-full px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.14em] ${
                    selected
                      ? "bg-forest text-gold shadow-md shadow-forest/15"
                      : "border border-sand bg-white text-forest/85 hover:border-gold hover:text-forest"
                  }`}
                >
                  {pillar.shortTitle} ({count})
                </button>
              );
            })}
          </div>

          <p className="text-xs font-medium uppercase tracking-widest text-muted">
            {filtered.length} {t.photoCountLabel}
          </p>
        </div>

        {/* Responsive Masonry Layout */}
        <div className="mt-10 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {filtered.map((photo, index) => (
            <figure
              key={photo.id}
              className="group relative break-inside-avoid overflow-hidden rounded-2xl border border-sand bg-white shadow-sm transition duration-300 hover:border-gold/70 hover:shadow-xl hover:shadow-forest/12"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="relative block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                aria-label={`${photo.title} — ${photo.location}`}
              >
                <div
                  className={`relative w-full overflow-hidden bg-forest ${
                    photo.orientation === "portrait"
                      ? "aspect-[3/4]"
                      : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={photo.image}
                    alt={photo.description || photo.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest/80 via-forest/15 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-90" />

                  <span className="absolute top-3.5 left-3.5 rounded-full bg-forest/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold backdrop-blur-sm">
                    {categoryLabels.get(photo.category) || photo.category}
                  </span>

                  <span className="absolute top-3.5 right-3.5 flex h-8 w-8 items-center justify-center rounded-full border border-gold/40 bg-forest/70 text-gold opacity-0 backdrop-blur-sm transition duration-300 group-hover:opacity-100">
                    <Expand className="h-3.5 w-3.5" />
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                    <p className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-gold">
                      <MapPin className="h-3 w-3 shrink-0" />
                      {photo.location}
                    </p>
                    <h3 className="mt-1 font-serif text-lg font-medium leading-snug text-white">
                      {photo.title}
                    </h3>
                  </div>
                </div>

                <figcaption className="p-4 text-xs leading-relaxed text-muted">
                  {photo.description}
                </figcaption>
              </button>
            </figure>
          ))}
        </div>
      </div>

      {/* Full-Screen Viewport-Centered Lightbox Modal (Portaled to document.body) */}
      {activePhoto &&
        lightboxIndex !== null &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex h-[100dvh] w-screen items-center justify-center bg-forest-deep/92 p-3 backdrop-blur-md sm:p-6 lg:p-10"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
          >
            {/* Backdrop Click Close */}
            <div
              className="fixed inset-0"
              onClick={closeLightbox}
              aria-hidden="true"
            />

            {/* Close Button */}
            <button
              type="button"
              onClick={closeLightbox}
              aria-label={t.closeLightbox}
              className="fixed top-3 right-3 z-30 inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 bg-forest/90 text-gold shadow-lg transition hover:bg-gold hover:text-forest sm:top-5 sm:right-5 sm:h-11 sm:w-11"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Previous Arrow */}
            {filtered.length > 1 && (
              <button
                type="button"
                onClick={showPrev}
                aria-label={t.previousPhoto}
                className="fixed top-1/2 left-2 z-30 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-gold/50 bg-forest/90 text-gold shadow-lg transition hover:bg-gold hover:text-forest sm:left-5 sm:h-11 sm:w-11"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            {/* Next Arrow */}
            {filtered.length > 1 && (
              <button
                type="button"
                onClick={showNext}
                aria-label={t.nextPhoto}
                className="fixed top-1/2 right-2 z-30 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-gold/50 bg-forest/90 text-gold shadow-lg transition hover:bg-gold hover:text-forest sm:right-5 sm:h-11 sm:w-11"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}

            {/* Centered Responsive Modal Card */}
            <div className="relative z-20 flex max-h-[88dvh] w-full max-w-[92vw] flex-col overflow-hidden rounded-2xl border border-gold/35 bg-forest shadow-2xl sm:max-w-2xl sm:rounded-3xl lg:h-[min(78dvh,680px)] lg:max-w-5xl lg:flex-row">
              {/* Image Stage */}
              <div className="relative h-[40dvh] w-full shrink-0 bg-black/55 sm:h-[46dvh] lg:h-full lg:flex-1">
                <Image
                  src={activePhoto.image}
                  alt={activePhoto.description || activePhoto.title}
                  fill
                  sizes="(max-width: 1024px) 92vw, 65vw"
                  className="object-contain p-2 sm:p-4"
                  priority
                />
              </div>

              {/* Info & CTA Panel */}
              <div className="flex min-h-0 flex-1 flex-col justify-between overflow-y-auto border-t border-gold/20 bg-forest-deep p-5 text-white sm:p-6 lg:w-[340px] lg:flex-none lg:border-t-0 lg:border-l">
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                    <span>
                      {categoryLabels.get(activePhoto.category) ||
                        activePhoto.category}
                    </span>
                    <span className="font-mono text-sand/70">
                      {lightboxIndex + 1} / {filtered.length}
                    </span>
                  </div>

                  <h2 className="mt-2.5 font-serif text-xl font-medium leading-snug text-white sm:text-2xl">
                    {activePhoto.title}
                  </h2>

                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-gold">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    {activePhoto.location}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-sand/90">
                    {activePhoto.description}
                  </p>
                </div>

                <div className="mt-5 space-y-2.5 border-t border-gold/20 pt-4">
                  {activePhoto.excursionSlug ? (
                    <Link
                      href={`/${locale}/excursions/${activePhoto.excursionSlug}`}
                      onClick={closeLightbox}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition hover:bg-gold-light sm:py-3"
                    >
                      {t.viewRelatedExcursion}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  ) : (
                    <Link
                      href={`/${locale}/excursions`}
                      onClick={closeLightbox}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition hover:bg-gold-light sm:py-3"
                    >
                      {t.exploreExcursionsCta}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  )}

                  <Link
                    href={
                      activePhoto.excursionSlug
                        ? `/${locale}/contact?tour=${encodeURIComponent(
                            activePhoto.excursionSlug
                          )}`
                        : `/${locale}/contact`
                    }
                    onClick={closeLightbox}
                    className="inline-flex w-full items-center justify-center rounded-full border border-gold/40 px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-sand transition hover:border-gold hover:bg-white/10 sm:py-2.5"
                  >
                    {t.planTripCta}
                  </Link>

                  <p className="hidden pt-1 text-center text-[10px] tracking-wider text-sand/55 sm:block">
                    {t.keyboardHint}
                  </p>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
