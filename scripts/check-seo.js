// Check the response HTML itself, without executing React or loading external scripts.
const assert = require("node:assert/strict");
const { existsSync, readFileSync } = require("node:fs");
const { JSDOM } = require("jsdom");
const photos = require("../src/AppComponents/Photos/selected-rows.json");

const origin = "https://www.yasv.win";
const read = (path) => readFileSync("build/" + path, "utf8");
const robots = read("robots.txt");
assert.match(robots, /User-agent: \*\s+Allow: \/\s/);
assert.ok(robots.includes(`Sitemap: ${origin}/sitemap.xml`));

const xml = new JSDOM(read("sitemap.xml"), { contentType: "application/xml" }).window.document;
const locations = (ns) =>
  Array.from(xml.getElementsByTagNameNS(ns, "loc"), (tag) => tag.textContent);
const urls = locations("http://www.sitemaps.org/schemas/sitemap/0.9");
const images = locations("http://www.google.com/schemas/sitemap-image/1.1");
const paths = ["/", "/projects/moviesdb", "/photo"];
assert.deepEqual(urls.sort(), paths.map((path) => origin + path).sort());
assert.deepEqual(images.sort(), photos.map((photo) => origin + photo.preview).sort());

const titles = new Set();
const descriptions = new Set();
const pages = new Map();
for (const url of urls) {
  const { pathname } = new URL(url);
  const html = read(pathname === "/" ? "index.html" : pathname.slice(1) + ".html");
  const { document } = new JSDOM(html, { url }).window;
  pages.set(pathname, document);
  const one = (selector) => {
    const matches = document.querySelectorAll(selector);
    assert.equal(matches.length, 1, `Expected one ${selector} at ${url}`);
    return matches[0];
  };
  assert.ok(one("main").textContent.length > 400, `Missing content at ${url}`);
  assert.ok(one("h1").textContent.trim());
  assert.equal(one('head link[rel="canonical"]').href, url);
  assert.equal(one('head meta[property="og:url"]').content, url);
  assert.equal(one('head meta[property="og:title"]').content, one("head title").textContent);
  assert.doesNotMatch(one('head meta[name="robots"]').content, /noindex|nofollow|nosnippet/);
  const description = one('head meta[name="description"]').content;
  assert.ok(document.title && description);
  titles.add(document.title);
  descriptions.add(description);
  const socialImage = new URL(one('head meta[property="og:image"]').content);
  assert.equal(socialImage.origin, origin);
  assert.ok(existsSync("build" + socialImage.pathname), socialImage.href);
  const schema = JSON.parse(one('script[type="application/ld+json"]').textContent);
  const graph = schema["@graph"];
  const author = graph.find((item) => item["@type"] === "Person");
  const page = graph.find((item) => item["@id"] === url + "#page");
  assert.equal(page.author["@id"], author["@id"]);
  assert.equal(page.url, url);
  assert.equal(page.description, description);
  console.log("Checked", url, page["@type"]);
}
assert.equal(titles.size, urls.length);
assert.equal(descriptions.size, urls.length);
for (const [path, document] of pages) {
  for (const link of document.querySelectorAll("a[href]")) {
    const target = new URL(link.href);
    if (target.origin !== origin) continue;
    const other = pages.get(target.pathname);
    assert.ok(
      other || existsSync("build" + target.pathname),
      `Broken link on ${path} to ${link.href}`,
    );
    if (target.hash) assert.ok(other?.getElementById(target.hash.slice(1)), link.href);
  }
  assert.ok(pages.get("/").querySelector(`a[href="${path}"]`), `Unlinked page ${path}`);
}
const gallery = [...pages.get("/photo").querySelectorAll("figure img")];
assert.deepEqual(gallery.map((img) => img.src).sort(), images);
for (const img of gallery) {
  assert.ok(
    img.alt && img.width && img.height && existsSync("build" + new URL(img.src).pathname),
    img.src,
  );
}
const errorPage = new JSDOM(read("404.html")).window.document;
assert.match(errorPage.querySelector('meta[name="robots"]').content, /noindex/);
assert.equal(errorPage.querySelector('link[rel="canonical"]'), null);
console.log(`Verified ${urls.length} pages and ${images.length} photos without JavaScript.`);
