import { readFile, access } from "node:fs/promises";
import { resolve } from "node:path";

const dmes = JSON.parse(await readFile(resolve("src/data/dmes.json"), "utf8"));
const fields = ["local_image", "card_image_avif", "card_image_webp", "detail_image_avif", "detail_image_webp"];
const paths = [...new Set(dmes.flatMap((dme) => fields.map((field) => dme[field]).filter(Boolean)))];
const missing = [];
for (const path of paths) {
  try { await access(resolve("public", path.slice(1))); }
  catch { missing.push(path); }
}

if (missing.length) {
  const base = process.env.NEXT_PUBLIC_DME_ASSET_BASE_URL;
  let validBase = false;
  try { validBase = new URL(base).protocol === "https:"; } catch { /* absent or invalid URL */ }
  if (!validBase) {
    console.error(`${missing.length} DME image files are absent. Restore the authorized local assets or set NEXT_PUBLIC_DME_ASSET_BASE_URL to their HTTPS host.`);
    console.error(`First missing image: ${missing[0]}`);
    process.exit(1);
  }
  console.log(`${missing.length} DME image paths will use the configured HTTPS asset host.`);
} else {
  console.log(`Verified ${paths.length} local DME image paths for ${dmes.length} catalog entries.`);
}
