import { Compass, HeartHandshake, MountainSnow, ShieldCheck } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import AmazighDivider from "@/components/AmazighDivider";

interface WhyZakiSectionProps {
  dict: Dictionary;
}

const icons = [MountainSnow, Compass, HeartHandshake, ShieldCheck];

export default function WhyZakiSection({ dict }: WhyZakiSectionProps) {
  return (
    <section className="relative overflow-hidden bg-forest py-14 text-white sm:py-24 lg:py-32">
      <div
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-gold/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 left-0 h-96 w-96 rounded-full bg-gold/8 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">
            {dict.whyZaki.eyebrow}
          </p>
          <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight text-white sm:text-5xl">
            {dict.whyZaki.title}
          </h2>
          <AmazighDivider className="my-6" />
          <p className="text-base leading-relaxed text-sand/85">
            {dict.whyZaki.subtitle}
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {dict.whyZaki.items.map((item, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-gold/20 bg-white/[0.03] p-7 backdrop-blur-sm transition hover:border-gold/50 hover:bg-white/[0.06]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-gold">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-medium text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-sand/80">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-14 grid grid-cols-2 gap-6 rounded-2xl border border-gold/25 bg-forest-deep/75 px-6 py-8 lg:grid-cols-4">
          {dict.whyZaki.stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-serif text-3xl font-semibold text-gold sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1.5 text-[11px] font-medium tracking-[0.16em] text-sand/85 uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
