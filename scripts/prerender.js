process.env.NODE_ENV = "production";
const { buildSync } = require("esbuild");
const { mkdirSync, readFileSync, writeFileSync } = require("node:fs");
const { dirname, resolve } = require("node:path");
const { createElement: h } = require("react");
const { renderToString } = require("react-dom/server");
const { StaticRouter } = require("react-router-dom");
const photos = require("../src/AppComponents/Photos/selected-rows.json");

// Compile the same components as the browser. Keep the Node bundle out of build/.
const outfile = resolve("node_modules/.cache/portfolio-render.cjs");
buildSync({
  entryPoints: ["src/App.js"],
  bundle: true,
  platform: "node",
  packages: "external",
  loader: { ".js": "jsx", ".css": "empty", ".png": "dataurl" },
  outfile,
});
const { default: App, pages, origin } = require(outfile);
const template = readFileSync("build/index.html", "utf8");

// React 19 puts head tags (including image preloads) before the root element.
for (const path of [...Object.keys(pages), "/404"]) {
  const markup = renderToString(
    h("div", { id: "root" }, h(StaticRouter, { location: path }, h(App))),
  );
  const start = markup.indexOf('<div id="root">');
  if (start < 0 || !template.includes('<div id="root"></div>')) {
    throw new Error("Missing React root in the HTML template or rendered page");
  }

  const html = template
    .replace("</head>", () => markup.slice(0, start) + "</head>")
    .replace('<div id="root"></div>', () => markup.slice(start));
  const file = path === "/" ? "build/index.html" : `build${path}.html`;
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  console.log("Rendered", file);
}

const escapeXml = (value) =>
  value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const urls = Object.keys(pages).map((path) => {
  const images =
    path === "/photo"
      ? photos
          .map(
            ({ preview }) =>
              `    <image:image><image:loc>${escapeXml(origin + preview)}</image:loc></image:image>\n`,
          )
          .join("")
      : "";
  return `  <url>\n    <loc>${escapeXml(origin + path)}</loc>\n${images}  </url>`;
});
writeFileSync(
  "build/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join("\n")}
</urlset>
`,
);

// Optional plain-text directory for readers that request it.
writeFileSync(
  "build/llms.txt",
  `# Yashasvi

> Full-stack developer at Tata Consultancy Services and creator of MoviesDB.

## Portfolio

${Object.entries(pages)
  .map(([path, page]) => `- [${page.title}](${origin}${path}) — ${page.description}`)
  .join("\n")}
- [Résumé (PDF)](${origin}/Resume.pdf)
`,
);
