import AmazighDivider from "@/components/AmazighDivider";
import HeroCinematicLoop, {
  type CinematicReelKey,
} from "@/components/HeroCinematicLoop";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  image?: string;
  imageAlt?: string;
  reel?: CinematicReelKey;
  compact?: boolean;
  className?: string;
}

const LEGACY_PLACEHOLDER_IMAGES = new Set([
  "/images/hero-atlas-sahara.jpg",
  "/images/atlas-hiking.jpg",
  "/images/zaki-story.jpg",
  "/images/desert-adventures.jpg",
  "/images/amazigh-culture.jpg",
  "/images/multiday-tours.jpg",
]);

function inferReelFromImage(image?: string): CinematicReelKey {
  if (!image) return "home";
  const lower = image.toLowerCase();
  if (lower.includes("desert") || lower.includes("sahara") || lower.includes("draa")) {
    return "desert";
  }
  if (lower.includes("amazigh") || lower.includes("story") || lower.includes("bougmez")) {
    return "culture";
  }
  if (lower.includes("atlas") || lower.includes("mgoun") || lower.includes("imlil")) {
    return "atlas";
  }
  if (lower.includes("gallery")) {
    return "gallery";
  }
  return "multiday";
}

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt,
  reel,
  compact = false,
  className = "",
}: PageHeroProps) {
  const resolvedReel = reel || inferReelFromImage(image);
  const useLeadImage =
    Boolean(image) && !LEGACY_PLACEHOLDER_IMAGES.has(image as string);

  return (
    <section
      className={`relative overflow-hidden bg-forest text-white ${
        compact
          ? "pt-24 pb-10 sm:pt-36 sm:pb-16"
          : "pt-24 pb-12 sm:pt-40 sm:pb-24"
      } ${className}`}
    >
      <HeroCinematicLoop
        reel={resolvedReel}
        leadImage={
          useLeadImage && image
            ? { src: image, alt: imageAlt || title }
            : undefined
        }
        overlayVariant="page"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold sm:text-[11px] sm:tracking-[0.28em]">
          {eyebrow}
        </p>
        <h1 className="mt-3 font-serif text-3xl font-medium leading-tight tracking-tight text-white sm:mt-4 sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <AmazighDivider className="my-5 sm:my-6" />
        {subtitle && (
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-sand/90 sm:text-lg">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
