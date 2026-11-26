/* Content guard-rails: fails the build on stale pricing wording or leftover old-site copy. */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
/* Client confidentiality: real client, person and worker names must never appear on the site. */
const CONFIDENTIAL = /\b(Mason|Ledger|Casey|Mandy|Sia|Theo|Ozzy|Quinn|Ava|Gray|Grey|Alana|Yora|Balmer|RM ?Watson|RMW|Navigate|navcfo|Aaron|Alicia|Queenscliff|HVIA|Heavy Vehicle|FMI|CCH-certified|CCH certified)\b/;
const BAD = [[CONFIDENTIAL, "confidential client or worker name"], [/Buy now · start this week/, "old buy label: use BUY_LABEL (the Stripe link is the setup fee only)"], [/all-in/i, '"all-in" (price is + GST and excludes Claude)'], [/includings/, "typo"], [/Most people save/i, "unsubstantiated hours claim"], [/\b(four|4) businesses|across four of them/i, "Lance runs two businesses (Model Citizn, EXL Cloud)"], [/Digi team|Digital Team</, "old brand name"]];
const files = []; const walk = (d) => readdirSync(d).forEach((f) => { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : /\.(astro|md|js)$/.test(f) && files.push(p); });
walk("src");
let fail = 0;
for (const f of files) { const s = readFileSync(f, "utf8"); for (const [re, why] of BAD) if (re.test(s)) { console.error(`✗ ${f}: ${why}`); fail++; } }
/* Every <video> needs a poster (mobile otherwise shows a black box with a spinner). */
for (const f of files) {
  for (const tag of readFileSync(f, "utf8").match(/<video\b[^>]*>/g) || []) {
    if (!/\bposter=/.test(tag)) { console.error(`✗ ${f}: <video> without poster: ${tag.slice(0, 80)}`); fail++; }
  }
}
console.log(fail ? `${fail} problem(s)` : `✓ ${files.length} files checked`); process.exit(fail ? 1 : 0);
