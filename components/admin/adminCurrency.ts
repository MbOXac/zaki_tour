export type AdminCurrency = "EUR" | "MAD" | "USD";

export const ADMIN_CURRENCY_STORAGE_KEY = "zaki_admin_currency";

export const ADMIN_CURRENCIES: Array<{
  code: AdminCurrency;
  label: string;
  unit: string;
}> = [
  { code: "EUR", label: "EUR €", unit: "€" },
  { code: "MAD", label: "MAD DH", unit: "DH" },
  { code: "USD", label: "USD $", unit: "$" },
];

export const DEFAULT_ADMIN_RATES: Record<AdminCurrency, number> = {
  EUR: 1,
  MAD: 10.8,
  USD: 1.08,
};

export function fromEur(
  amountEur: number,
  currency: AdminCurrency,
  rates: Record<AdminCurrency, number>
): number {
  const safe = Number(amountEur) || 0;
  return Math.round(safe * (rates[currency] || 1));
}

export function toEur(
  amountInCurrency: number,
  currency: AdminCurrency,
  rates: Record<AdminCurrency, number>
): number {
  const safe = Number(amountInCurrency) || 0;
  if (currency === "EUR") return Math.max(0, Math.round(safe));
  const rate = rates[currency] || DEFAULT_ADMIN_RATES[currency] || 1;
  return Math.max(0, Math.round(safe / rate));
}

export function formatAdminMoney(
  amountEur: number,
  currency: AdminCurrency,
  rates: Record<AdminCurrency, number>
): string {
  const converted = fromEur(amountEur, currency, rates);
  const formatted = converted.toLocaleString("en-US");
  if (currency === "MAD") return `${formatted} DH`;
  if (currency === "USD") return `$${formatted}`;
  return `€${formatted}`;
}

export function getCurrencyUnit(currency: AdminCurrency): string {
  if (currency === "MAD") return "DH";
  if (currency === "USD") return "$";
  return "€";
}
