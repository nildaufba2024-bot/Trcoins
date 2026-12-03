import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import lighthouse from "lighthouse";
import * as chromeLauncher from "chrome-launcher";
import desktopConfig from "lighthouse/core/config/desktop-config.js";

const chromePath = process.argv[2];
if (!chromePath) throw new Error("Pass the local Chromium executable path as the first argument.");
const output = resolve("reports");
await mkdir(output, { recursive: true });
const chrome = await chromeLauncher.launch({ chromePath, chromeFlags: ["--headless=new", "--no-sandbox", "--disable-gpu"] });
const cases = [
  ["inicio-mobile", "/", "mobile"], ["inicio-desktop", "/", "desktop"],
  ["coins-mobile", "/coins", "mobile"],
  ["dmes-mobile", "/dmes", "mobile"], ["dmes-desktop", "/dmes", "desktop"],
  ["servicos-mobile", "/servicos", "mobile"],
  ["suporte-mobile", "/suporte", "mobile"],
  ["dme-mobile", "/dmes/kerolin-nicoli-c6154f13-57a3-4193-8833-37262756611d", "mobile"],
];
const summary = {};
try {
  for (const [name, path, device] of cases.filter(([name]) => !process.env.TR_LIGHTHOUSE_CASE || name === process.env.TR_LIGHTHOUSE_CASE)) {
    const url = `http://127.0.0.1:3107${path}`;
    const flags = { port: chrome.port, output: "json", logLevel: "error", onlyCategories: ["performance", "accessibility", "best-practices"] };
    const result = await lighthouse(url, flags, device === "desktop" ? desktopConfig : undefined);
    if (!result) throw new Error(`Lighthouse produced no result for ${name}`);
    const lhr = result.lhr;
    const scores = Object.fromEntries(Object.entries(lhr.categories).map(([key, category]) => [key, Math.round((category.score ?? 0) * 100)]));
    const failures = Object.values(lhr.audits).filter((audit) => audit.score !== null && audit.score < 0.9 && audit.scoreDisplayMode !== "informative" && audit.scoreDisplayMode !== "manual").map((audit) => ({ id: audit.id, title: audit.title, score: audit.score, displayValue: audit.displayValue })).slice(0, 30);
    summary[name] = { url, device, scores, failures, lighthouseVersion: lhr.lighthouseVersion, fetchTime: lhr.fetchTime };
    await writeFile(resolve(output, `lighthouse-${name}.json`), JSON.stringify(lhr, null, 2));
    console.log(name, scores);
  }
} finally {
  await chrome.kill();
}
await writeFile(resolve(output, "lighthouse-summary.json"), JSON.stringify(summary, null, 2));
