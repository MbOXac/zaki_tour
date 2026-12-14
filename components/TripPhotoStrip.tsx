"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Camera, ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import FallbackImage from "@/components/FallbackImage";
import AmazighDivider from "@/components/AmazighDivider";

export interface TripGalleryPhoto {
  src: string;
  alt: string;
  title?: string;
  caption?: string;
}

const HEADINGS: Record<Locale, { eyebrow: string; title: string; zoomHint: string }> = {
  en: {
    eyebrow: "On the Trail",
    title: "Moments from This Journey",
    zoomHint: "View full photo",
  },
  fr: {
    eyebrow: "Sur le Sentier",
    title: "En Images : Ce Voyage",
    zoomHint: "Agrandir la photo",
  },
  de: {
    eyebrow: "Unterwegs",
    title: "Impressionen dieser Reise",
    zoomHint: "Foto vergrößern",
  },
  es: {
    eyebrow: "En Ruta",
    title: "Imágenes de Esta Travesía",
    zoomHint: "Ampliar foto",
  },
  zh: {
    eyebrow: "沿途实拍",
    title: "行程实景相册",
    zoomHint: "查看大图",
  },
};

export default function TripPhotoStrip({
  locale,
  photos,
}: {
  locale: Locale;
  photos: TripGalleryPhoto[];
}) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const copy = HEADINGS[locale] || HEADINGS.en;

  useEffect(() => {
    if (activeIdx === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIdx(null);
      if (e.key === "ArrowRight") {
        setActiveIdx((i) => (i === null ? 0 : (i + 1) % photos.length));
      }
      if (e.key === "ArrowLeft") {
        setActiveIdx((i) =>
          i === null ? 0 : (i - 1 + photos.length) % photos.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeIdx, photos.length]);

  if (!photos || photos.length === 0) return null;

  const activePhoto = activeIdx !== null ? photos[activeIdx] : null;

  return (
    <div>
      <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-dark">
        <Camera className="h-3.5 w-3.5" />
        {copy.eyebrow}
      </p>
      <h2 className="mt-2 font-serif text-3xl font-medium text-forest">
        {copy.title}
      </h2>
      <AmazighDivider align="left" className="my-4" />

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {photos.map((photo, idx) => {
          const isFeaturedLead = idx === 0 && photos.length % 2 === 1 && photos.length >= 3;
          return (
          <button
            key={photo.src}
            type="button"
            onClick={() => setActiveIdx(idx)}
            className={`group relative overflow-hidden rounded-2xl border border-sand bg-sand-soft text-left transition hover:border-gold focus:outline-none focus:ring-2 focus:ring-gold ${
              isFeaturedLead ? "sm:col-span-2" : ""
            }`}
            aria-label={`${copy.zoomHint}: ${photo.title || photo.alt}`}
          >
            <div
              className={`relative w-full overflow-hidden bg-forest ${
                isFeaturedLead ? "aspect-[16/9]" : "aspect-[4/3]"
              }`}
            >
              <FallbackImage
                src={photo.src}
                alt={photo.alt}
                fill
                sizes={
                  isFeaturedLead
                    ? "(max-width: 640px) 100vw, 60vw"
                    : "(max-width: 640px) 100vw, 35vw"
                }
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-forest/75 text-white opacity-90 backdrop-blur-sm transition group-hover:bg-gold group-hover:text-forest">
                <Expand className="h-3.5 w-3.5" />
              </span>
            </div>
            {(photo.title || photo.caption) && (
              <div className="p-3.5">
                {photo.title && (
                  <p className="font-serif text-base font-medium text-forest group-hover:text-gold-dark">
                    {photo.title}
                  </p>
                )}
                {photo.caption && (
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">
                    {photo.caption}
                  </p>
                )}
              </div>
            )}
          </button>
          );
        })}
      </div>

      {/* Lightbox Modal (portaled to body so it always centers in the viewport) */}
      {activePhoto &&
        activeIdx !== null &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-forest-deep/95 p-4 backdrop-blur-md sm:p-8"
            onClick={() => setActiveIdx(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title || activePhoto.alt}
          >
            <button
              type="button"
              onClick={() => setActiveIdx(null)}
              className="fixed right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-forest/90 text-white shadow-lg transition hover:border-gold hover:text-gold sm:right-6 sm:top-6"
              aria-label="Close photo viewer"
            >
              <X className="h-5 w-5" />
            </button>

            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIdx((activeIdx - 1 + photos.length) % photos.length);
                  }}
                  className="fixed left-3 top-1/2 z-20 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-forest/90 text-white shadow-lg transition hover:border-gold hover:text-gold sm:left-6"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIdx((activeIdx + 1) % photos.length);
                  }}
                  className="fixed right-3 top-1/2 z-20 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-forest/90 text-white shadow-lg transition hover:border-gold hover:text-gold sm:right-6"
                  aria-label="Next photo"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <div
              className="mx-auto flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-gold/35 bg-forest shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-[min(68vh,600px)] w-full shrink-0 bg-forest-deep">
                <FallbackImage
                  key={activePhoto.src}
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 900px"
                  className="object-contain object-center p-2 sm:p-3"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-4 text-white">
                <div className="max-w-2xl">
                  {activePhoto.title && (
                    <p className="font-serif text-lg font-medium text-gold">
                      {activePhoto.title}
                    </p>
                  )}
                  {activePhoto.caption && (
                    <p className="mt-1 text-xs leading-relaxed text-sand/85 sm:text-sm">
                      {activePhoto.caption}
                    </p>
                  )}
                </div>
                <span className="text-xs font-semibold uppercase tracking-widest text-sand/70">
                  {activeIdx + 1} / {photos.length}
                </span>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
