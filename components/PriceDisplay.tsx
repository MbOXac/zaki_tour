"use client";

import { useCurrency } from "@/context/CurrencyContext";

interface PriceDisplayProps {
  amountEur: number;
  maxAmountEur?: number;
  className?: string;
  noteClassName?: string;
  showSettledNote?: boolean;
  settledInEurLabel?: string;
  prefix?: string;
  suffix?: string;
}

export default function PriceDisplay({
  amountEur,
  maxAmountEur,
  className = "",
  noteClassName = "block text-[10px] font-normal text-muted",
  showSettledNote = true,
  settledInEurLabel = "settled in EUR",
  prefix,
  suffix,
}: PriceDisplayProps) {
  const { currency, formatConverted } = useCurrency();

  const primary =
    typeof maxAmountEur === "number"
      ? `${formatConverted(amountEur)} – ${formatConverted(maxAmountEur)}`
      : formatConverted(amountEur);

  const eurReference =
    typeof maxAmountEur === "number"
      ? `€${Math.round(amountEur).toLocaleString("en-US")}–€${Math.round(maxAmountEur).toLocaleString("en-US")} EUR`
      : `€${Math.round(amountEur).toLocaleString("en-US")} EUR`;

  return (
    <span className="inline-block">
      <span className={className}>
        {prefix ? `${prefix} ` : ""}
        {primary}
        {suffix ? ` ${suffix}` : ""}
      </span>
      {currency !== "EUR" && showSettledNote && (
        <span className={noteClassName}>
          ≈ {eurReference} — {settledInEurLabel}
        </span>
      )}
    </span>
  );
}
