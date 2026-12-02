"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Coins } from "lucide-react";
import { CURRENCIES, useCurrency } from "@/context/CurrencyContext";

interface CurrencySwitcherProps {
  label?: string;
  variant?: "pill" | "minimal";
}

export default function CurrencySwitcher({
  label = "Currency",
  variant = "pill",
}: CurrencySwitcherProps) {
  const { currency, setCurrency, currencyMeta } = useCurrency();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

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
            : "inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-gold/35 bg-white/5 px-2 py-1.5 text-[11px] font-medium tracking-wider text-sand transition hover:border-gold hover:bg-gold/15 hover:text-white sm:px-2.5 sm:text-xs"
        }
      >
        <Coins className="h-3.5 w-3.5 text-gold" />
        <span className="sm:hidden">{currency}</span>
        <span className="hidden sm:inline">{currencyMeta.shortLabel}</span>
        <ChevronDown
          className={`h-3 w-3 text-gold/80 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 z-[70] mt-2 w-48 max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-gold/30 bg-forest-deep py-1.5 shadow-2xl shadow-black/40 backdrop-blur-md"
        >
          {CURRENCIES.map((item) => {
            const active = item.code === currency;
            return (
              <button
                key={item.code}
                type="button"
                role="menuitem"
                onClick={() => {
                  setCurrency(item.code);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between px-4 py-2 text-left text-xs transition ${
                  active
                    ? "bg-gold/15 font-semibold text-gold"
                    : "text-sand/90 hover:bg-white/5 hover:text-white"
                }`}
              >
                <span>{item.label}</span>
                <span className="text-[10px] tracking-widest opacity-80">
                  {item.symbol}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
