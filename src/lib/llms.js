/* llms.txt / llms-full.txt (https://llmstxt.org), generated from site.js + content collections. */
import { getCollection } from "astro:content";
import { SITE, PRICING, TEAM, AUDIENCES, STEPS, FAQS, money, inclGst } from "./site.js";
const U = (p) => SITE.url + p;

async function load() {
  const articles = (await getCollection("articles", ({ data }) => !data.draft)).sort((a, b) => +b.data.date - +a.data.date);
  const compare = await getCollection("compare");
  return { articles, compare };
}

function summary() {
  return [
    `# ${SITE.name}`,
    "",
    `> ${SITE.name} is a done-for-you service that sets up six AI digital workers on Claude (Anthropic) for consultants, fractional CFOs, executives and founders. Each worker does one job: operations, strategy, research, builds, legal and compliance, and a chief of staff that coordinates the rest. It is a service of ${SITE.legalName} (${SITE.street}, ${SITE.locality} ${SITE.region} ${SITE.postcode}, Australia), run by Lance Rubin CA.`,
    "",
    "Key facts:",
    "",
    `- Price: ${money(PRICING.total)} + GST (${money(inclGst(PRICING.total))} incl. GST, AUD) for a ${PRICING.projectMonths}-month project. ${money(PRICING.implementation)} + GST upfront for implementation incl. month-1 support; ${money(PRICING.management)} + GST after month 1 for support in months 2 and 3. The client's Claude Pro or Max subscription is separate.`,
    `- Setup: ${PRICING.sessions} remote sessions over Microsoft Teams (${STEPS.map((s) => s.name.toLowerCase()).join("; ")}). Live in ${PRICING.liveInWeeks} weeks.`,
    "- Ownership: the workers run in the client's own Claude account and the client keeps them. No ongoing licence fee.",
    "- Control: workers draft and prepare; the client approves anything sent, signed, booked or published. The compliance worker is not a lawyer and does not give legal advice.",
    `- Contact: Lance Rubin, ${SITE.email}, ${SITE.phone}. Book a call: ${U("/contact")}`,
  ].join("\n");
}

export async function llmsTxt() {
  const { articles, compare } = await load();
  const o = [summary(), "", "## Service", ""];
  o.push(`- [Pricing](${U("/pricing")}): fees, what's included and FAQs`);
  o.push(`- [How it works](${U("/how-it-works")}): the three setup sessions and timeline`);
  o.push(`- [About Lance Rubin](${U("/about")}): founder, Chartered Accountant`);
  o.push(`- [Results](${U("/case-studies")}): how people use their Digiteam`, "");
  o.push("## The six workers", "");
  for (const w of TEAM) o.push(`- [${w.name}, ${w.searchName}](${U("/team/" + w.slug)}): ${w.answer}`);
  o.push("", "## Who it's for", "");
  for (const a of AUDIENCES) o.push(`- [${a.title}](${U("/for/" + a.slug)})`);
  o.push("", "## Comparisons", "");
  for (const c of compare) o.push(`- [${c.data.title}](${U("/compare/" + c.id)}): ${c.data.answer}`);
  o.push("", "## Articles", "");
  for (const a of articles) o.push(`- [${a.data.title}](${U("/articles/" + a.id)}): ${a.data.answer}`);
  o.push("", "## Optional", "", `- [Full text](${U("/llms-full.txt")})`, `- [Privacy policy](${U("/privacy")})`, `- [Terms of service](${U("/terms")})`, "");
  return o.join("\n");
}

export async function llmsFullTxt() {
  const { articles, compare } = await load();
  const o = [summary(), "", "## FAQs", ""];
  for (const [q, a] of FAQS) o.push(`### ${q}`, "", a, "");
  o.push("## The six workers", "");
  for (const w of TEAM) {
    o.push(`### ${w.name}, ${w.searchName} (${U("/team/" + w.slug)})`, "", w.answer, "");
    for (const [t, b] of w.does) o.push(`- ${t}: ${b}`);
    o.push(`- Boundary: ${w.boundary}`, "");
  }
  for (const c of compare) {
    o.push(`## ${c.data.title}`, "", `Source: ${U("/compare/" + c.id)}`, "", c.data.answer, "", `| | Digiteam | ${c.data.alternative} |`, "| --- | --- | --- |");
    for (const r of c.data.rows) o.push(`| ${r.label} | ${r.digiteam} | ${r.other} |`);
    o.push("", c.body.trim(), "");
  }
  for (const a of articles) o.push(`## ${a.data.title}`, "", `Source: ${U("/articles/" + a.id)} · Lance Rubin, CA`, "", a.data.answer, "", a.body.trim(), "");
  return o.join("\n");
}
