"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";

export type CinematicReelKey =
  | "home"
  | "atlas"
  | "desert"
  | "culture"
  | "multiday"
  | "gallery";

export interface HeroScene {
  src: string;
  alt: string;
  motion: "kb-zoom-in" | "kb-zoom-out" | "kb-pan-right";
  objectPosition?: string;
}

const REELS: Record<CinematicReelKey, HeroScene[]> = {
  home: [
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
  ],
  atlas: [
    {
      src: "/images/excursions/mgoun-7-day-trek.jpg",
      alt: "Towering High Atlas summit slopes above terraced mountain ridges",
      motion: "kb-zoom-in",
      objectPosition: "object-center",
    },
    {
      src: "/images/excursions/imlil-high-atlas-valleys-trek.jpg",
      alt: "Pack mules and trekkers crossing a sunlit High Atlas ridge trail",
      motion: "kb-zoom-out",
      objectPosition: "object-center",
    },
    {
      src: "/images/excursions/ait-bougmez-valley-discovery.jpg",
      alt: "Golden light over a High Atlas massif framed by Aït Bougmez valley trees",
      motion: "kb-pan-right",
      objectPosition: "object-center",
    },
    {
      src: "/images/gallery/high-atlas-ridge-panorama.jpg",
      alt: "Sweeping High Atlas mountain ridge panorama under clear blue skies",
      motion: "kb-zoom-in",
      objectPosition: "object-center",
    },
    {
      src: "/images/gallery/high-atlas-snow-dusted-ridge.jpg",
      alt: "Snow-dusted High Atlas highland massif in soft mountain light",
      motion: "kb-zoom-out",
      objectPosition: "object-center",
    },
  ],
  desert: [
    {
      src: "/images/excursions/draa-valley-dunes-oasis.jpg",
      alt: "Local guide and camel caravan crossing golden dunes dotted with oasis shrubs",
      motion: "kb-zoom-in",
      objectPosition: "object-center",
    },
    {
      src: "/images/excursions/merzouga-erg-chebbi-luxury-camp.jpg",
      alt: "Wind-rippled golden Sahara sand dunes stretching beneath blue skies",
      motion: "kb-pan-right",
      objectPosition: "object-center",
    },
    {
      src: "/images/gallery/sahara-camel-caravan-dusk-dunes.jpg",
      alt: "Loaded camel caravan crossing warm orange Sahara dunes at dusk",
      motion: "kb-zoom-out",
      objectPosition: "object-center",
    },
    {
      src: "/images/excursions/agafay-stone-desert-sunset-dinner.jpg",
      alt: "Desert camp and resting camels beneath glowing sunset clouds",
      motion: "kb-zoom-in",
      objectPosition: "object-center",
    },
    {
      src: "/images/gallery/sahara-sculpted-golden-sand-dunes.jpg",
      alt: "Sculpted golden sand dune ridges glowing in late afternoon sun",
      motion: "kb-zoom-out",
      objectPosition: "object-center",
    },
  ],
  culture: [
    {
      src: "/images/excursions/ait-bougmez-happy-valley-trek.jpg",
      alt: "Traditional mud-brick Amazigh village houses and green orchards in Aït Bougmez",
      motion: "kb-zoom-in",
      objectPosition: "object-center",
    },
    {
      src: "/images/excursions/amazigh-village-immersion-cooking.jpg",
      alt: "Earthen Amazigh dwellings behind green orchard trees at the foot of the High Atlas",
      motion: "kb-zoom-out",
      objectPosition: "object-center",
    },
    {
      src: "/images/gallery/ait-bougmez-kasbah-blue-doorway.jpg",
      alt: "Traditional earthen Amazigh kasbah doorway in the Aït Bougmez Valley",
      motion: "kb-pan-right",
      objectPosition: "object-center",
    },
    {
      src: "/images/gallery/amazigh-village-street-welcome.jpg",
      alt: "Sunlit earthen Amazigh village lane welcoming travelers in the High Atlas",
      motion: "kb-zoom-in",
      objectPosition: "object-center",
    },
    {
      src: "/images/excursions/ait-bougmez-valley-discovery.jpg",
      alt: "Lush walnut and poplar groves framed against sunlit Atlas peaks",
      motion: "kb-zoom-out",
      objectPosition: "object-center",
    },
  ],
  multiday: [
    {
      src: "/images/excursions/grand-morocco-private-expedition-8-days.jpg",
      alt: "Camel caravan crossing golden Sahara dunes led by a local guide",
      motion: "kb-zoom-in",
      objectPosition: "object-center",
    },
    {
      src: "/images/excursions/mgoun-7-day-trek.jpg",
      alt: "High Atlas summit slopes rising over rocky ridges and foothills",
      motion: "kb-zoom-out",
      objectPosition: "object-center",
    },
    {
      src: "/images/excursions/draa-valley-dunes-oasis.jpg",
      alt: "Draa desert dunes with camel caravan and distant oasis palm trees",
      motion: "kb-pan-right",
      objectPosition: "object-center",
    },
    {
      src: "/images/excursions/ait-bougmez-happy-valley-trek.jpg",
      alt: "Terracotta kasbah and Amazigh village surrounded by Aït Bougmez orchards",
      motion: "kb-zoom-in",
      objectPosition: "object-center",
    },
    {
      src: "/images/gallery/morocco-atlantic-coast-hikers-overlook.jpg",
      alt: "Hikers overlooking sweeping Moroccan Atlantic cliffs and ocean horizon",
      motion: "kb-zoom-out",
      objectPosition: "object-center",
    },
  ],
  gallery: [
    {
      src: "/images/gallery/high-atlas-ridge-panorama.jpg",
      alt: "High Atlas mountain ridge panorama across Moroccan highland valleys",
      motion: "kb-zoom-in",
      objectPosition: "object-center",
    },
    {
      src: "/images/gallery/sahara-sculpted-golden-sand-dunes.jpg",
      alt: "Sculpted golden Sahara dunes glowing beneath crisp Moroccan light",
      motion: "kb-pan-right",
      objectPosition: "object-center",
    },
    {
      src: "/images/excursions/ait-bougmez-happy-valley-trek.jpg",
      alt: "Mud-brick Amazigh village perched above green valley orchards",
      motion: "kb-zoom-out",
      objectPosition: "object-center",
    },
    {
      src: "/images/gallery/morocco-atlantic-coastal-cliff-trek.jpg",
      alt: "Coastal trail winding along dramatic Moroccan Atlantic sea cliffs",
      motion: "kb-zoom-in",
      objectPosition: "object-center",
    },
    {
      src: "/images/gallery/sahara-camel-caravan-dusk-dunes.jpg",
      alt: "Camel caravan crossing glowing amber Sahara dunes at twilight",
      motion: "kb-zoom-out",
      objectPosition: "object-center",
    },
  ],
};

// Each scene displays for 4s with a silky 1.6s overlapping crossfade (~20s endless loop)
const SCENE_DURATION_MS = 4000;

interface HeroCinematicLoopProps {
  reel?: CinematicReelKey;
  leadImage?: { src: string; alt: string };
  customScenes?: { src: string; alt: string }[];
  overlayVariant?: "hero" | "page";
}

const MOTION_CYCLE: HeroScene["motion"][] = [
  "kb-zoom-in",
  "kb-zoom-out",
  "kb-pan-right",
];

export default function HeroCinematicLoop({
  reel = "home",
  leadImage,
  customScenes,
  overlayVariant = "hero",
}: HeroCinematicLoopProps) {
  const customKey = (customScenes || []).map((s) => s.src).join("|");

  const scenes = useMemo<HeroScene[]>(() => {
    if (customScenes && customScenes.length > 0) {
      const seen = new Set<string>();
      const list: HeroScene[] = [];
      for (const item of customScenes) {
        const src = item.src?.trim();
        if (!src || seen.has(src)) continue;
        seen.add(src);
        list.push({
          src,
          alt: item.alt || "Zaki Tours & Adventures Morocco",
          motion: MOTION_CYCLE[list.length % MOTION_CYCLE.length],
          objectPosition: "object-center",
        });
      }
      if (list.length > 0) return list;
    }

    const base = REELS[reel] || REELS.home;
    if (!leadImage?.src) return base;

    const normalizedLead = leadImage.src.trim();
    const deduped = base.filter((s) => s.src !== normalizedLead).slice(0, 4);
    return [
      {
        src: normalizedLead,
        alt: leadImage.alt || "Zaki Tours & Adventures Morocco",
        motion: "kb-zoom-in",
        objectPosition: "object-center",
      },
      ...deduped,
    ];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reel, leadImage?.src, leadImage?.alt, customKey]);

  const [state, setState] = useState<{
    activeIndex: number;
    prevIndex: number;
    runKeys: number[];
  }>(() => ({
    activeIndex: 0,
    prevIndex: Math.max(0, scenes.length - 1),
    runKeys: scenes.map((_, i) => (i === 0 ? 1 : 0)),
  }));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setState((curr) => {
        const len = scenes.length;
        if (len <= 1) return curr;
        const nextIndex = (curr.activeIndex + 1) % len;
        const nextKeys =
          curr.runKeys.length === len
            ? [...curr.runKeys]
            : Array.from({ length: len }, (_, i) => curr.runKeys[i] || 0);
        nextKeys[nextIndex] = (nextKeys[nextIndex] || 0) + 1;
        return {
          activeIndex: nextIndex,
          prevIndex: curr.activeIndex,
          runKeys: nextKeys,
        };
      });
    }, SCENE_DURATION_MS);

    return () => window.clearInterval(timer);
  }, [scenes.length]);

  return (
    <div className="pointer-events-none absolute inset-0 z-0 isolate overflow-hidden bg-forest">
      {scenes.map((scene, idx) => {
        const isActive = idx === state.activeIndex;
        const isPrevious = idx === state.prevIndex;
        const isVisible = isActive || isPrevious;
        const isExternal = /^https?:\/\//i.test(scene.src);

        return (
          <div
            key={`${reel}-${scene.src}`}
            className={`absolute inset-0 transition-opacity duration-[1600ms] ease-in-out will-change-opacity ${
              isActive
                ? "z-10 opacity-100"
                : isPrevious
                  ? "z-0 opacity-100"
                  : "z-0 opacity-0"
            }`}
          >
            <div
              key={state.runKeys[idx] || 0}
              className={`relative h-full w-full will-change-transform ${
                isVisible && (state.runKeys[idx] || 0) > 0
                  ? scene.motion
                  : "scale-105"
              }`}
            >
              <Image
                src={scene.src}
                alt={scene.alt}
                fill
                priority={idx === 0}
                unoptimized={isExternal}
                sizes="100vw"
                className={`object-cover ${scene.objectPosition || "object-center"}`}
              />
            </div>
          </div>
        );
      })}

      {/* Luxury dark-forest editorial overlays stay strictly behind hero copy */}
      {overlayVariant === "hero" ? (
        <>
          <div className="absolute inset-0 z-20 bg-gradient-to-r from-forest/90 via-forest/60 to-forest/25" />
          <div className="absolute inset-0 z-20 bg-gradient-to-t from-forest via-forest/20 to-forest/55" />
        </>
      ) : (
        <>
          <div className="absolute inset-0 z-20 bg-forest/45" />
          <div className="absolute inset-0 z-20 bg-gradient-to-b from-forest/85 via-forest/50 to-forest" />
        </>
      )}
    </div>
  );
}
