import rows from "@/data/price-history.json";

export const amounts = [50_000, 100_000, 1_000_000, 5_000_000, 30_000_000] as const;
export type Platform = "PS / XBOX" | "PC";
export type Method = "Sniper" | "Buy Now" | "Lance";
export type CurrentQuote = { status: "available"; total: string; source: "official" } | { status: "unavailable"; reason: string };
export type QuoteSelection = { platform: Platform; method: Method; amount: number };
export interface CurrentPriceProvider {
  quote(selection: QuoteSelection): Promise<CurrentQuote>;
}

const history = new Map(
  rows.map((row) => [`${row.platform}|${row.method}|${row.requested_coins}`, row.total.replace(/\u00a0/g, " ")]),
);

export function lookupHistoricalPrice(platform: Platform, method: Method, amount: number): string | null {
  return history.get(`${platform}|${method}|${amount}`) ?? null;
}

export function historicalPriceForAmount(platform: Platform, method: Method, amount: number): { total: string; proportional: boolean } | null {
  if (!Number.isInteger(amount) || amount < amounts[0] || amount > amounts[amounts.length - 1]) return null;
  const recorded = lookupHistoricalPrice(platform, method, amount);
  if (recorded) return { total: recorded, proportional: false };
  const base = lookupHistoricalPrice(platform, method, 100_000);
  if (!base) return null;
  const baseCents = Math.round(Number(base.replace(/[^\d,]/g, "").replace(",", ".")) * 100);
  if (!Number.isFinite(baseCents)) return null;
  const cents = Math.round(baseCents * amount / 100_000);
  return { total: new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(cents / 100), proportional: true };
}

export function amountToSliderPosition(amount: number): number {
  if (amount <= amounts[0]) return 0;
  if (amount >= amounts[amounts.length - 1]) return amounts.length - 1;
  const upper = amounts.findIndex((value) => value >= amount);
  if (amounts[upper] === amount) return upper;
  const lower = upper - 1;
  return lower + (amount - amounts[lower]) / (amounts[upper] - amounts[lower]);
}

export function sliderPositionToAmount(position: number): number {
  const clamped = Math.max(0, Math.min(amounts.length - 1, position));
  const lower = Math.floor(clamped);
  if (lower >= amounts.length - 1) return amounts[amounts.length - 1];
  return Math.round(amounts[lower] + (amounts[lower + 1] - amounts[lower]) * (clamped - lower));
}

export function formatCoins(amount: number): string {
  return amount.toLocaleString("pt-BR");
}

export function parseCoins(raw: string): number | null {
  if (!/^[0-9.]+$/.test(raw.trim())) return null;
  const value = Number(raw.replace(/\./g, ""));
  return Number.isInteger(value) && value >= 50_000 && value <= 30_000_000 ? value : null;
}

/** Integration boundary. The historical snapshot never acts as a live offer. */
const pendingProvider: CurrentPriceProvider = {
  async quote(_selection) {
    return { status: "unavailable", reason: "Fonte oficial de preços vigentes pendente de configuração." };
  },
};

export async function getCurrentQuote(selection: QuoteSelection, provider: CurrentPriceProvider = pendingProvider): Promise<CurrentQuote> {
  return provider.quote(selection);
}
