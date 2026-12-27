import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const base = process.argv[2];
async function get(route, file) {
  if (!base) return readFileSync("out/" + file, "utf8");
  const response = await fetch(new URL(route, base), { headers: { Accept: "text/html" } });
  assert.equal(response.status, 200, route);
  return response.text();
}

const sitemap = await get("/sitemap.xml", "sitemap.xml");
assert.match(await get("/robots.txt", "robots.txt"), /Allow: \//);
const titles = new Set();
for (const [route, copy] of Object.entries({
  "/": "DELIVERING",
  "/services": "Exhibition Booths",
  "/services/led-digital-displays": "Indoor Advertisement",
  "/services/av-technical-production": "Visual Equipment Coordination",
  "/services/event-production": "Innovative Event Design",
  "/services/exhibition-booths": "Custom Booth Construction",
  "/services/brand-activations-roadshows": "Pop-Up Experiences",
  "/services/mall-kiosks-retail-displays": "Custom Mall Kiosks",
  "/services/3d-projection-mapping": "Architectural Mapping",
  "/work": "Our Work",
  "/contact": "info@axizpro.com"
})) {
  const html = (await get(route, (route.slice(1) || "index") + ".html"))
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, "");
  assert.equal(html.match(/<h1\b/g)?.length, 1, route);
  assert.ok(html.split("<body")[1].includes(copy), route);
  assert.doesNotMatch(html, /noindex/i);
  assert.match(html, /<meta name="description" content="[^"]+"/);
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  assert.equal(new URL(canonical).pathname, route);
  assert.ok(sitemap.includes("<loc>" + canonical + "</loc>"));
  const title = html.match(/<title>(.+?)<\/title>/)?.[1];
  assert.ok(title && !titles.has(title));
  titles.add(title);
  console.log("HTML verified", route);
}
