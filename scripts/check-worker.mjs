// Run against the local production-mode Wrangler preview with npm run cf:check.
// The same checks can be imported by a workerd test using a service binding.
const origin = "https://waleion.com";
const title = "Waleion - Building Software That Moves Business Forward";

export async function checkWorker(send, { previewHost = false } = {}) {
  function assert(value, message) { if (!value) throw new Error(message); }
  async function get(path, expected = 200) {
    const response = await send(path, { redirect: "manual" });
    assert(response.status === expected, `${path}: expected ${expected}, received ${response.status}`);
    return response;
  }
  const xml = await (await get("/sitemap.xml")).text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]));
  assert(urls.length && urls.every(url => url.origin === origin), "Invalid production sitemap");
  assert(new Set(urls.map(url => url.pathname)).size === urls.length, "Duplicate sitemap entries");
  const robots = await (await get("/robots.txt")).text();
  assert(robots.includes("Sitemap: " + origin + "/sitemap.xml"), "Missing robots sitemap");
  const assets = new Set(["/favicon.ico", "/favicon.svg", "/apple-icon.png", "/icon.png", "/manifest.webmanifest"]);
  for (const path of [...urls.map(url => url.pathname), "/thank-you"]) {
    const response = await get(path);
    assert(Boolean(response.headers.get("x-robots-tag")?.includes("noindex")) === previewHost, path + " incorrect host indexing header");
    const html = await response.text();
    assert(!html.includes('href="/#home"'), path + " links to the old home fragment");
    assert((html.match(/<h1(?:\s|>)/g) ?? []).length === 1, path + " missing unique heading");
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    assert(canonical && new URL(canonical).href === new URL(path, origin).href, path + " incorrect canonical");
    if (path === "/") assert(html.includes(`<title>${title}</title>`), "Incorrect homepage title");
    for (const match of html.matchAll(/\s(?:src|href)="(\/(?:_next\/static|images|brand|icons|og)\/[^"?#]+)(?:\?[^"]*)?"/g)) assets.add(match[1]);
    for (const match of html.matchAll(/<style[^>]+data-href="([^"]+)"/g)) {
      for (const url of match[1].split(/\s+/)) assets.add(url);
    }
    for (const match of html.matchAll(/<img\s[^>]*>/g)) {
      const tag = match[0];
      const src = tag.match(/\ssrc="([^"]+)"/)?.[1];
      assert(src?.endsWith(".webp"), path + " serves a non-WebP content image: " + src);
      const candidates = tag.match(/\ssrcSet="([^"]+)"/i)?.[1];
      for (const candidate of candidates?.split(",") ?? []) {
        const url = candidate.trim().split(/\s+/)[0];
        assert(url.endsWith(".webp"), path + " has a non-WebP image candidate: " + url);
        assets.add(url);
      }
    }
    const image = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
    assert(image, path + " missing share image");
    assets.add(new URL(image).pathname);
  }
  for (const path of assets) {
    const result = await get(path);
    assert((await result.arrayBuffer()).byteLength > 0, path + " empty asset");
  }
  for (const path of ["/about", "/insights", "/get-started", "/services/missing", "/projects/missing", "/work/missing", "/work/founder-mvp"]) await (await get(path, 404)).body?.cancel();
  for (const [path, destination] of [["/contact/thank-you?name=Example", "/thank-you"], ["/services", "/#services"], ["/projects", "/work"], ["/contact/", "/contact"]]) {
    const result = await get(path, 308);
    assert(new URL(result.headers.get("location"), origin).href === new URL(destination, origin).href, path + " incorrect redirect");
    await result.body?.cancel();
  }
  for (const path of ["/api/contact", "/api/data-rights"]) await (await get(path, 405)).body?.cancel();
  return { indexedPages: urls.length, assets: assets.size };
}

if (typeof process !== "undefined" && process.argv?.[1]?.endsWith("/check-worker.mjs")) {
  const base = "http://127.0.0.1:8787";
  console.log(await checkWorker((path, init) => fetch(new URL(path, base), init), { previewHost: true }));
}
