// Run after STATIC_EXPORT=1 npm run build. Works without a browser or a server.
import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import { gzipSync } from "node:zlib";
const html = readFileSync("out/index.html", "utf8");
const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
assert.equal(new Set(ids).size, ids.length, "Duplicate DOM IDs");
for (const [, target] of html.matchAll(/href="#([^"]+)"/g))
  assert.ok(ids.includes(target), target);
const apply = [
  ...html.matchAll(
    /<a [^>]*href="(https:\/\/hackjnu5\.devfolio\.co\/\?auto_apply=true)"[^>]*>/g,
  ),
];
assert.equal(apply.length, 2, "Hero and community links should open Devfolio");
const json = JSON.parse(
  html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1],
);
assert.equal(
  Date.parse(json.endDate) - Date.parse(json.startDate),
  30.5 * 3600000,
);
assert.ok(html.includes("20270129T033000Z%2F20270130T100000Z"));
assert.ok(!html.includes("fonts.googleapis.com"));
const assets = new Set(
  [...html.matchAll(/(?:src|href|srcSet)="(\/[^"]+)"/g)].map(
    (m) => m[1].split("?")[0],
  ),
);
for (const path of assets) statSync("out" + path);
for (const path of ["desert.webp", "desert-mobile.webp"]) {
  const size = statSync("out/" + path).size;
  assert.ok(
    size < (path.includes("mobile") ? 75 : 160) * 1024,
    path + " exceeds its image budget",
  );
  console.log(path, size, "bytes");
}
const scripts = [...assets].filter((url) => url.endsWith(".js"));
const size = scripts.reduce(
  (n, url) => n + gzipSync(readFileSync("out" + url)).length,
  0,
);
console.log(
  "Referenced JS including framework and legacy bundles, gzipped:",
  size,
  "bytes",
);
console.log(
  "Verified anchors, assets, Devfolio CTAs, JSON-LD and calendar times.",
);
