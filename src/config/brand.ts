/** TR COINS contact points are intentionally unset until approved. */
export const brand = {
  name: "TR COINS",
  whatsapp: process.env.TR_WHATSAPP ?? null,
  instagram: process.env.TR_INSTAGRAM_URL ?? null,
  tiktok: process.env.TR_TIKTOK_URL ?? null,
} as const;
