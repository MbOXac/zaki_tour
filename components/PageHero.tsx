import FallbackImage from "@/components/FallbackImage";
import AmazighDivider from "@/components/AmazighDivider";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  image: string;
  imageAlt: string;
}

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-forest pt-24 pb-12 text-white sm:pt-40 sm:pb-24">
      <div className="absolute inset-0">
        <FallbackImage
          src={image}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forest/85 via-forest/75 to-forest" />
      </div>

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
