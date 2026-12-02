"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown, Globe } from "lucide-react";
import { localeMeta, locales, type Locale } from "@/lib/i18n/config";

interface LanguageSwitcherProps {
  locale: Locale;
  label: string;
  variant?: "pill" | "minimal";
}

export default function LanguageSwitcher({
  locale,
  label,
  variant = "pill",
}: LanguageSwitcherProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const switchTo = (nextLocale: Locale) => {
    setOpen(false);
    if (nextLocale === locale) return;

    const segments = pathname.split("/");
    if (segments.length > 1 && (locales as readonly string[]).includes(segments[1])) {
      segments[1] = nextLocale;
      router.push(segments.join("/") || `/${nextLocale}`);
    } else {
      router.push(`/${nextLocale}`);
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={label}
        aria-expanded={open}
        className={
          variant === "minimal"
            ? "inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-2 py-1 text-[11px] font-medium tracking-wider text-sand/90 transition hover:bg-white/10 hover:text-gold"
            : "inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-gold/35 bg-white/5 px-2 py-1.5 text-[11px] font-medium tracking-wider text-sand transition hover:border-gold hover:bg-gold/15 hover:text-white sm:gap-1.5 sm:px-2.5 sm:text-xs"
        }
      >
        <Globe className="h-3.5 w-3.5 text-gold" />
        <span>{localeMeta[locale].shortLabel}</span>
        <ChevronDown
          className={`h-3 w-3 text-gold/80 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 z-[70] mt-2 w-40 overflow-hidden rounded-xl border border-gold/30 bg-forest-deep py-1.5 shadow-2xl shadow-black/40 backdrop-blur-md"
        >
          {locales.map((code) => {
            const info = localeMeta[code];
            const active = code === locale;
            return (
              <button
                key={code}
                type="button"
                role="menuitem"
                onClick={() => switchTo(code)}
                className={`flex w-full items-center justify-between px-4 py-2 text-left text-xs transition ${
                  active
                    ? "bg-gold/15 font-semibold text-gold"
                    : "text-sand/90 hover:bg-white/5 hover:text-white"
                }`}
              >
                <span>{info.nativeName}</span>
                <span className="text-[10px] tracking-widest opacity-75">
                  {info.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
