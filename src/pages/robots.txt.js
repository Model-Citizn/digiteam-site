import { IS_PRODUCTION } from "../lib/site.js";
/* Staging blocks all crawlers; production welcomes search and AI crawlers (AEO). */
export function GET() {
  const body = IS_PRODUCTION
    ? `# Digiteam - digiteam.com.au\n# Search and AI crawlers welcome.\nUser-agent: *\nAllow: /\n\nSitemap: https://digiteam.com.au/sitemap-index.xml\n`
    : `# STAGING - not for indexing. Set SITE_ENV=production for the live build.\nUser-agent: *\nDisallow: /\n`;
  return new Response(body, { headers: { "Content-Type": "text/plain" } });
}
