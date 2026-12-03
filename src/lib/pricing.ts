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
