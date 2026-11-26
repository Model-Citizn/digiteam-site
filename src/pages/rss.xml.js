import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import { SITE } from "../lib/site.js";
export async function GET(context) {
  const posts = (await getCollection("articles", ({ data }) => !data.draft)).sort((a, b) => +b.data.date - +a.data.date);
  return rss({
    title: "Digiteam articles",
    description: "Guides on AI digital workers for consultants, fractional CFOs, executives and founders.",
    site: context.site || SITE.url,
    items: posts.map((p) => ({ title: p.data.title, description: p.data.description, pubDate: p.data.date, link: `/articles/${p.id}/` })),
    customData: "<language>en-au</language>",
  });
}
