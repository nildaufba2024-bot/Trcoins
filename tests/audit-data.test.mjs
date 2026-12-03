import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const json = (name) => JSON.parse(readFileSync(resolve(root, "src", "data", name), "utf8"));
const routes = json("audited-routes.json");
const dmes = json("dmes.json");
const prices = json("price-history.json");

test("five app screens and all 25 DME IDs are present", () => {
  assert.equal(routes.length, 31);
  assert.equal(new Set(routes).size, 31);
  assert.deepEqual(routes.slice(0, 5), ["/", "/coins", "/dmes", "/servicos", "/suporte"]);
  assert.equal(routes.at(-1), "/privacidade");
  assert.equal(dmes.length, 25);
  assert.equal(new Set(dmes.map((dme) => dme.id)).size, 25);
  for (const dme of dmes) {
    assert.ok(routes.includes(`/dmes/${dme.id}`), dme.id);
    assert.ok(existsSync(resolve(root, "public", dme.local_image.slice(1))), dme.local_image);
    assert.equal(dme.historical_prices_collected_on, "2026-12-02");
  }
});

test("30 historical price samples have unique platform/method/amount keys", () => {
  assert.equal(prices.length, 30);
  const keys = prices.map((row) => `${row.platform}|${row.method}|${row.requested_coins}`);
  assert.equal(new Set(keys).size, 30);
  assert.ok(prices.every((row) => /^R\$\s?/.test(row.total)));
});
