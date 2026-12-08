import type { Currency } from "./types.ts";

const symbols: Record<Currency, string> = {
  IDR: "Rp",
  USD: "$",
  EUR: "€",
};

export function formatCurrency(amount: number, currency: Currency): string {
  const formatted = amount.toFixed(2).replace(".", ",");
  return `${symbols[currency]}${formatted}`;
}
