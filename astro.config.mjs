import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { readFileSync, writeFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { SITE } from "./src/lib/site.js";

/* <lastmod> for the sitemap: an article or comparison uses its front-matter date (or "updated"); every other page
   uses SITE.updated in src/lib/site.js, so bump that when core page copy changes. */
const lastmod = (url) => {
  const m = new URL(url).pathname.match(/^\/(articles|compare)\/([^/]+)\/?$/);
  if (m) {
    const f = `./src/content/${m[1]}/${m[2]}.md`;
    if (existsSync(f)) {
      const fm = readFileSync(f, "utf8").split("---")[1] || "";
      const d = (fm.match(/^updated:\s*(\S+)/m) || fm.match(/^date:\s*(\S+)/m) || [])[1];
      if (d) return new Date(d).toISOString();
    }
  }
  return new Date(SITE.updated).toISOString();
};

/* After the build, point internal page links at the served URL ("/about" -> "/about/", "/pricing#faq" -> "/pricing/#faq").
   GitHub Pages 301-redirects the slash-less form, and a redirect on every internal link wastes crawler visits. */
const trailingSlashLinks = () => ({
  name: "trailing-slash-links",
  hooks: {
    "astro:build:done": ({ dir }) => {
      const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
      for (const f of walk(fileURLToPath(dir)).filter((f) => f.endsWith(".html"))) {
        const html = readFileSync(f, "utf8");
        const out = html.replace(/href="(\/[^"#?.]*?[^/"#?.])(#[^"]*)?"/g, (_, p, h = "") => `href="${p}/${h}"`);
        if (out !== html) writeFileSync(f, out);
      }
    },
  },
});

export default defineConfig({
  site: "https://digiteam.com.au",
  trailingSlash: "ignore",
  build: { format: "directory", inlineStylesheets: "always" },
  integrations: [trailingSlashLinks(), sitemap({ filter: (p) => !/\/404\/?$/.test(p), serialize: (item) => ({ ...item, lastmod: lastmod(item.url) }) })],
});
