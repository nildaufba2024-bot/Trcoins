import dmeData from "@/data/dmes.json";

export type Dme = {
  id: string;
  name: string;
  reward: string | null;
  description: string | null;
  expires_display: string | null;
  repeatability_display: string | null;
  prices: Record<string, string>;
  player: string | null;
  overall: string | number | null;
  position: string | null;
  club: string | null;
  nationality: string | null;
  league: string | null;
  requirements: string | null;
  availability: string | null;
  local_image: string;
  card_image_avif: string;
  card_image_webp?: string;
  detail_image_avif?: string;
  detail_image_webp?: string;
  previous_local_image?: string;
  image_width: number;
  image_height: number;
  historical_prices_collected_on: string;
};

export const dmes = dmeData as Dme[];

export function getDme(id: string): Dme | undefined {
  return dmes.find((item) => item.id === id);
}

export function verifiedFacts(dme: Dme): Array<[string, string]> {
  const candidates: Array<[string, string | number | null]> = [
    ["Jogador", dme.player], ["Overall", dme.overall], ["Posição", dme.position],
    ["Clube", dme.club], ["Nacionalidade", dme.nationality], ["Liga", dme.league],
    ["Requisitos", dme.requirements],
  ];
  return candidates.filter(([, value]) => value !== null && value !== "") as Array<[string, string]>;
}
