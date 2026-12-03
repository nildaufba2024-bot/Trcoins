import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { transform } from "lightningcss";

const publicDir = resolve("public");
const order = ["style.css", "supremo.css", "supremo-03-2.css", "gtr-campaign.css", "simulator-gtr.css", "catalogo.css", "catalogo-03-2.css", "local-pages.css", "consolidacao-gtr.css", "implementation.css", "app-shell.css", "reference-match.css", "screen-reference.css", "mobile-app.css", "home-official.css", "home-model.css", "dme-model.css"];
const parts = await Promise.all(order.map((name) => readFile(resolve(publicDir, name), "utf8")));
const source = parts.map((css, index) => `/* ${order[index]} */\n${css}`).join("\n");
const bundled = transform({ filename: "gtr.css", code: Buffer.from(source), minify: true, errorRecovery: false });
await writeFile(resolve(publicDir, "gtr.css"), bundled.code);
console.log(`gtr.css: ${bundled.code.length} bytes from ${order.length} approved stylesheets`);
