"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type CurrencyCode = "EUR" | "MAD" | "USD" | "GBP";

export interface CurrencyMeta {
  code: CurrencyCode;
  symbol: string;
  label: string;
  shortLabel: string;
}

export const CURRENCIES: CurrencyMeta[] = [
  { code: "EUR", symbol: "€", label: "Euro (EUR)", shortLabel: "EUR €" },
  { code: "MAD", symbol: "MAD", label: "Moroccan Dirham (MAD)", shortLabel: "MAD" },
  { code: "USD", symbol: "$", label: "US Dollar (USD)", shortLabel: "USD $" },
  { code: "GBP", symbol: "£", label: "British Pound (GBP)", shortLabel: "GBP £" },
];

export const DEFAULT_RATES: Record<CurrencyCode, number> = {
  EUR: 1,
  MAD: 10.8,
  USD: 1.08,
  GBP: 0.85,
};

const STORAGE_KEY = "zaki_currency";
const VALID_CODES = new Set<CurrencyCode>(["EUR", "MAD", "USD", "GBP"]);

interface CurrencyContextValue {
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  rates: Record<CurrencyCode, number>;
  convertFromEur: (amountEur: number) => number;
  formatConverted: (amountEur: number, targetCurrency?: CurrencyCode) => string;
  currencyMeta: CurrencyMeta;
}

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

export function formatCurrencyAmount(
  amount: number,
  code: CurrencyCode
): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  const formatted = safe.toLocaleString("en-US");
  switch (code) {
    case "EUR":
      return `€${formatted}`;
    case "USD":
      return `$${formatted}`;
    case "GBP":
      return `£${formatted}`;
    case "MAD":
      return `${formatted} MAD`;
  }
}

export function CurrencyProvider({ children }: { children: ReactNode }) {
  // Always initialize as EUR during SSR to prevent React hydration mismatches
  const [currency, setCurrencyState] = useState<CurrencyCode>("EUR");
  const [rates, setRates] = useState<Record<CurrencyCode, number>>(DEFAULT_RATES);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as CurrencyCode | null;
      if (saved && VALID_CODES.has(saved)) {
        setCurrencyState(saved);
      }
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/rates")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { rates?: Record<string, number> } | null) => {
        if (!active || !data?.rates) return;
        setRates({
          EUR: 1,
          MAD:
            typeof data.rates.MAD === "number" && data.rates.MAD > 0
              ? data.rates.MAD
              : DEFAULT_RATES.MAD,
          USD:
            typeof data.rates.USD === "number" && data.rates.USD > 0
              ? data.rates.USD
              : DEFAULT_RATES.USD,
          GBP:
            typeof data.rates.GBP === "number" && data.rates.GBP > 0
              ? data.rates.GBP
              : DEFAULT_RATES.GBP,
        });
      })
      .catch(() => {
        // Keep static fallback rates
      });

    return () => {
      active = false;
    };
  }, []);

  const setCurrency = useCallback((code: CurrencyCode) => {
    if (!VALID_CODES.has(code)) return;
    setCurrencyState(code);
    try {
      window.localStorage.setItem(STORAGE_KEY, code);
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const convertFromEur = useCallback(
    (amountEur: number) => {
      const rate = rates[currency] ?? 1;
      const converted = amountEur * rate;
      // Round MAD to nearest 10 for clean Moroccan pricing presentation
      if (currency === "MAD") {
        return Math.round(converted / 10) * 10;
      }
      return Math.round(converted);
    },
    [currency, rates]
  );

  const formatConverted = useCallback(
    (amountEur: number, targetCurrency?: CurrencyCode) => {
      const code = targetCurrency ?? currency;
      const rate = rates[code] ?? 1;
      const raw = amountEur * rate;
      const rounded = code === "MAD" ? Math.round(raw / 10) * 10 : Math.round(raw);
      return formatCurrencyAmount(rounded, code);
    },
    [currency, rates]
  );

  const currencyMeta = useMemo(
    () => CURRENCIES.find((c) => c.code === currency) ?? CURRENCIES[0],
    [currency]
  );

  const value = useMemo<CurrencyContextValue>(
    () => ({
      currency,
      setCurrency,
      rates,
      convertFromEur,
      formatConverted,
      currencyMeta,
    }),
    [currency, setCurrency, rates, convertFromEur, formatConverted, currencyMeta]
  );

  return (
    <CurrencyContext.Provider value={value}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency(): CurrencyContextValue {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    return {
      currency: "EUR",
      setCurrency: () => {},
      rates: DEFAULT_RATES,
      convertFromEur: (amountEur: number) => Math.round(amountEur),
      formatConverted: (amountEur: number, target?: CurrencyCode) =>
        formatCurrencyAmount(amountEur, target ?? "EUR"),
      currencyMeta: CURRENCIES[0],
    };
  }
  return ctx;
}
