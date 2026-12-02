import { NextResponse } from "next/server";

export const revalidate = 86400; // 24 hours

export type CurrencyCode = "EUR" | "MAD" | "USD" | "GBP";

export const FALLBACK_RATES: Record<CurrencyCode, number> = {
  EUR: 1,
  MAD: 10.8,
  USD: 1.08,
  GBP: 0.85,
};

function isValidRate(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value > 0;
}

export async function GET() {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3500);

    const response = await fetch("https://open.er-api.com/v6/latest/EUR", {
      signal: controller.signal,
      next: { revalidate: 86400 },
    });
    clearTimeout(timeout);

    if (!response.ok) {
      throw new Error(`Rates API HTTP ${response.status}`);
    }

    const data = (await response.json()) as {
      rates?: Record<string, unknown>;
      time_last_update_utc?: string;
    };

    const rawRates = data.rates ?? {};
    const rates: Record<CurrencyCode, number> = {
      EUR: 1,
      MAD: isValidRate(rawRates.MAD) ? rawRates.MAD : FALLBACK_RATES.MAD,
      USD: isValidRate(rawRates.USD) ? rawRates.USD : FALLBACK_RATES.USD,
      GBP: isValidRate(rawRates.GBP) ? rawRates.GBP : FALLBACK_RATES.GBP,
    };

    return NextResponse.json(
      {
        base: "EUR",
        rates,
        source: "live",
        updatedAt: data.time_last_update_utc || new Date().toISOString(),
      },
      {
        headers: {
          "Cache-Control":
            "public, s-maxage=86400, stale-while-revalidate=43200",
        },
      }
    );
  } catch {
    return NextResponse.json(
      {
        base: "EUR",
        rates: FALLBACK_RATES,
        source: "fallback",
        updatedAt: new Date().toISOString(),
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=3600",
        },
      }
    );
  }
}
