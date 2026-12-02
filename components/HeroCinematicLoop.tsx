"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

interface HeroScene {
  src: string;
  alt: string;
  motion: "kb-zoom-in" | "kb-zoom-out" | "kb-pan-right";
  objectPosition?: string;
}

const HERO_SCENES: HeroScene[] = [
  {
    src: "/images/excursions/ait-bougmez-happy-valley-trek.jpg",
    alt: "Traditional mud-brick Amazigh village and green orchards in the Aït Bougmez Valley",
    motion: "kb-zoom-in",
    objectPosition: "object-center",
  },
  {
    src: "/images/excursions/imlil-high-atlas-valleys-trek.jpg",
    alt: "Pack mules and trekkers crossing a sunlit rocky High Atlas mountain ridge",
    motion: "kb-zoom-out",
    objectPosition: "object-center",
  },
  {
    src: "/images/excursions/merzouga-erg-chebbi-luxury-camp.jpg",
    alt: "Sweeping golden Sahara sand dunes with footprints climbing a sunlit crest",
    motion: "kb-pan-right",
    objectPosition: "object-center",
  },
  {
    src: "/images/excursions/marrakech-kasbahs-dades-sahara-4-days.jpg",
    alt: "Camel caravan and local guides walking along a sunlit golden desert dune ridge",
    motion: "kb-zoom-in",
    objectPosition: "object-center",
  },
  {
    src: "/images/excursions/agafay-stone-desert-sunset-dinner.jpg",
    alt: "Desert bivouac camp and camels beneath glowing sunset clouds",
    motion: "kb-zoom-out",
    objectPosition: "object-center",
  },
];

// Each scene displays for 3.6s with a silky 1.6s overlapping crossfade (~18s endless loop)
const SCENE_DURATION_MS = 3600;

export default function HeroCinematicLoop() {
  const [state, setState] = useState<{
    activeIndex: number;
    prevIndex: number;
    runKeys: number[];
  }>({
    activeIndex: 0,
    prevIndex: HERO_SCENES.length - 1,
    runKeys: HERO_SCENES.map((_, i) => (i === 0 ? 1 : 0)),
  });

  useEffect(() => {
    const timer = window.setInterval(() => {
      setState((curr) => {
        const nextIndex = (curr.activeIndex + 1) % HERO_SCENES.length;
        const nextKeys = [...curr.runKeys];
        nextKeys[nextIndex] = (nextKeys[nextIndex] || 0) + 1;
        return {
          activeIndex: nextIndex,
          prevIndex: curr.activeIndex,
          runKeys: nextKeys,
        };
      });
    }, SCENE_DURATION_MS);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 z-0 isolate overflow-hidden bg-forest">
      {HERO_SCENES.map((scene, idx) => {
        const isActive = idx === state.activeIndex;
        const isPrevious = idx === state.prevIndex;
        const isVisible = isActive || isPrevious;

        return (
          <div
            key={scene.src}
            className={`absolute inset-0 transition-opacity duration-[1600ms] ease-in-out will-change-opacity ${
              isActive
                ? "z-10 opacity-100"
                : isPrevious
                  ? "z-0 opacity-100"
                  : "z-0 opacity-0"
            }`}
          >
            <div
              key={state.runKeys[idx]}
              className={`relative h-full w-full will-change-transform ${
                isVisible && state.runKeys[idx] > 0 ? scene.motion : "scale-105"
              }`}
            >
              <Image
                src={scene.src}
                alt={scene.alt}
                fill
                priority={idx === 0}
                sizes="100vw"
                className={`object-cover ${scene.objectPosition || "object-center"}`}
              />
            </div>
          </div>
        );
      })}

      {/* Luxury dark-forest gradients stay strictly behind the hero copy */}
      <div className="absolute inset-0 z-20 bg-gradient-to-r from-forest/90 via-forest/60 to-forest/25" />
      <div className="absolute inset-0 z-20 bg-gradient-to-t from-forest via-forest/20 to-forest/55" />
    </div>
  );
}
