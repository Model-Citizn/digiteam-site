/*
 * Digiteam — SITE CONFIG (single source of truth)
 * ------------------------------------------------
 * Every price, link, contact detail, worker and audience used across the site lives here.
 * Pages, FAQs, JSON-LD, llms.txt and meta tags all read from this file. Change it once.
 */

export const SITE = {
  name: "Digiteam",
  legalName: "Model Citizn Pty Limited", // as on modelcitizn.com (privacy policy), Nov 2026
  abn: "34 609 855 058", // ABN Lookup, confirmed by Lance Nov 2026
  url: "https://digiteam.com.au",
  tagline: "Your AI digital team. Built for you.",
  description:
    "Digiteam sets up six AI digital workers on Claude for consultants, CFOs and founders: ops, strategy, research, builds, compliance and a chief of staff.",
  email: "lance@modelcitizn.com",
  phone: "+61 405 329 098",
  street: "Level 4, 80 Market St",
  postcode: "3205",
  locality: "Melbourne",
  region: "VIC",
  country: "AU",
  founder: {
    name: "Lance Rubin",
    jobTitle: "Founder",
    credentials: "CA",
    linkedin: "https://www.linkedin.com/in/financial-modelling", // from modelcitizn.com
  },
  sameAs: ["https://www.modelcitizn.com", "https://exlcloud.io", "https://maven.com/modelcitizn", "https://www.facebook.com/modelcitizn/", "https://www.youtube.com/@modelcitizn1281", "https://x.com/model_citizn"],
  updated: "2026-11-26", // shown as "Last updated" on core pages
};

/*
 * Search-engine visibility. Set by the build environment, not in this file:
 *   SITE_ENV=production → indexable           ← only the live digiteam.com.au build
 *   anything else       → staging: noindex everywhere, robots.txt disallows all, staging bar shown
 */
/* Absolute URL for a page, in the form GitHub Pages actually serves: directories end in "/" (/about redirects to /about/).
 * Use for canonical tags, structured data, llms.txt and anything else that names a URL. Files (/llms.txt) are left alone. */
export const abs = (p = "/") => {
  const [path, hash] = p.split("#");
  const clean = path === "" || path === "/" ? "/" : /\.[a-z0-9]+$/i.test(path) || path.endsWith("/") ? path : path + "/";
  return SITE.url + clean + (hash ? "#" + hash : "");
};

/*
 * Analytics and search verification: the same plumbing as modelcitizn.com (GA4 + Search Console), feeding the
 * Marketing Command Centre. Loaded on production builds only; an empty value means that tag is not loaded at all.
 *   ga4                      Measurement ID of the Digiteam GA4 property ("G-…"). Admin → Data streams → digiteam.com.au.
 *   googleSiteVerification   Only if Search Console is verified by HTML tag. The DNS TXT record (domain property,
 *                            as for sc-domain:modelcitizn.com) is preferred and needs nothing here.
 * Conversion events sent to GA4 (mark the first three as key events in GA4 Admin → Events):
 *   book_call (any Calendly link) · begin_checkout (Stripe setup-fee link, value = setup fee) · contact_email (mailto)
 *   video_start (explainer, inline or modal) · roi_calculator_use (first move of an ROI slider on a page)
 *   cta_click (internal buttons, e.g. nav "Book a call" → /contact, the first step before book_call)
 * Each click event carries cta_location (nav, hero, cta, footer, card or the page section) and page_path.
 */
export const ANALYTICS = {
  ga4: "",
  googleSiteVerification: "",
};

export const IS_PRODUCTION =
  (typeof process !== "undefined" && process.env.SITE_ENV === "production") || import.meta.env?.SITE_ENV === "production";
/* PREVIEW=1 builds the relative-link copy used for the Claude artifact review (no frame-buster). */
export const IS_PREVIEW = typeof process !== "undefined" && process.env.PREVIEW === "1";

/* ── The offer (confirmed by Lance, Nov 2026) ─────────────────────────────── */
export const PRICING = {
  currency: "AUD",
  gstRate: 0.1,
  total: 3000, // excl GST, the whole 3-month project
  implementation: 2500, // excl GST, upfront, includes month-1 support
  management: 500, // excl GST, covers months 2 and 3, billed after month 1
  projectMonths: 3,
  liveInWeeks: "2–3",
  sessions: 3,
};
export const inclGst = (n) => Math.round(n * (1 + PRICING.gstRate));
export const money = (n) => "$" + n.toLocaleString("en-AU");
export const PRICE_LINE = `${money(PRICING.total)} + GST`; // "$3,000 + GST"
/* Label for every button that goes to LINKS.buy. That Stripe link charges the setup fee only, so say so. */
export const BUY_LABEL = `Pay ${money(PRICING.implementation)} + GST setup · start this week`;

/* ROI calculator defaults (same as the old site). weeksPerMonth = 52/12. */
export const ROI = { rate: 150, minRate: 75, maxRate: 400, hours: 9, minHours: 3, maxHours: 20, weeksPerMonth: 4.33 };

export const LINKS = {
  book: "https://calendly.com/model_citizn", // swap for a dedicated Digiteam discovery-call event if Lance sets one up
  buy: "https://buy.stripe.com/3cIbJ3czB8f1gRC9TY6Ri00", // setup fee ($2,500 + GST) — Lance is fixing tax/product name in Stripe; replace URL when he sends the new one
  heroVideo: "/media/hero-bg.mp4", // looping hero background, same footage as the original site (re-encoded, no audio)
  heroPoster: "/media/hero-bg-poster.jpg",
  explainer: "/media/digiteam-explainer.mp4",
  explainerPoster: "/media/digiteam-explainer-poster.jpg",
  modelCitizn: "https://www.modelcitizn.com",
  exlCloud: "https://exlcloud.io",
  maven: "https://maven.com/modelcitizn",
};

export const NAV = [
  ["The team", "/team"],
  ["Who it's for", "/for/fractional-cfos"],
  ["How it works", "/how-it-works"],
  ["Pricing", "/pricing"],
  ["Results", "/case-studies"],
  ["Articles", "/articles"],
];

/* ── The six workers ───────────────────────────────────────────────────────
 * slug = role-first URL (what people search for). name = persona (brand flavour).
 */
export const TEAM = [
  {
    slug: "ai-operations-assistant",
    name: "Hulk",
    role: "Ops Powerhouse",
    searchName: "AI operations assistant",
    icon: "cog",
    accent: "coral",
    blurb: "Calendar, inbox, meeting prep, follow-ups",
    detail:
      "Runs the admin engine of your day. Triages your inbox, preps your calendar, drafts follow-ups and makes sure no loose end drops.",
    example: "Cleared a 40-email backlog into 6 decisions before 9am.",
    answer:
      "Hulk is an AI operations assistant that runs the admin layer of your working day: inbox triage, calendar management, meeting prep, follow-up drafts and document retrieval. It works inside your own Microsoft 365 or Google Workspace through Claude connectors and keeps its replies short enough to read on a phone.",
    does: [
      ["Morning run-down", "What's on today, what changed overnight and the three things that need you first."],
      ["Inbox triage", "Sorts a backlog into decide, delegate, reply and ignore, with draft replies ready to send."],
      ["Meeting prep", "Pulls the thread history, attachments and open actions for each meeting on your calendar."],
      ["Follow-ups", "Drafts the follow-up email from your notes and tracks who still owes you what."],
      ["Find that document", "Searches SharePoint, OneDrive, Teams or Drive so you don't have to remember where it lives."],
    ],
    tools: ["Microsoft 365 (Outlook, Teams, SharePoint)", "Google Workspace (Gmail, Calendar, Drive)", "Calendly"],
    boundary: "Hulk drafts and prepares. You approve anything that is sent, booked or deleted.",
    faqs: [
      ["Can an AI assistant send emails on my behalf?", "Hulk drafts replies and you send them. We set it up so nothing leaves your outbox without your approval."],
      ["Does Hulk work with Outlook and Teams?", "Yes. Hulk connects to Microsoft 365 through Claude's Microsoft 365 connector, or to Google Workspace if that is what you use."],
    ],
  },
  {
    slug: "ai-strategy-advisor",
    name: "Sam",
    role: "Strategic Thinker",
    searchName: "AI strategy advisor",
    icon: "brain",
    accent: "steel",
    blurb: "Decision support, pre-mortems, pitch review",
    detail:
      "Your sparring partner. Stress-tests big calls, runs pre-mortems and pressure-checks a pitch before it leaves your desk.",
    example: "Found the hole in a proposal that would have cost the deal.",
    answer:
      "Sam is an AI strategy advisor that acts as a sparring partner for decisions. It works in five modes: sounding board, decision support, pre-mortem, pitch review and priority reset. Every recommendation states its evidence and assumptions, and Sam is set up to push back on weak logic rather than agree with you.",
    does: [
      ["Decision support", "Lays out the options, the criteria and the evidence for each, then makes a recommendation."],
      ["Pre-mortem", "Assumes the plan failed and works backwards to the most likely reasons, before you commit."],
      ["Pitch and proposal review", "Reads it the way the client will and flags the gaps, the soft claims and the missing numbers."],
      ["Priority reset", "When everything is urgent, sorts your list by leverage and tells you what to drop."],
      ["Second-order thinking", "Traces what happens after the obvious consequence, across your other workstreams."],
    ],
    tools: ["Your Claude projects and files", "Research hand-offs from Rich"],
    boundary: "Sam advises. The decision, and the accountability for it, stays with you.",
    faqs: [
      ["Will an AI strategy advisor just agree with me?", "Not this one. Sam's instructions require it to test your reasoning, name missing assumptions and argue the other side before recommending anything."],
      ["What's the difference between Sam and Rich?", "Rich finds out what is true. Sam works out what to do about it."],
    ],
  },
  {
    slug: "ai-research-analyst",
    name: "Rich",
    role: "Research Analyst",
    searchName: "AI research analyst",
    icon: "search",
    accent: "steel",
    blurb: "Market scans, competitor briefs, regulatory updates",
    detail:
      "Walks you into every meeting prepared: company briefs, market scans, competitor intel and the latest regulatory changes.",
    example: "Built a full briefing pack overnight for a 30-minute meeting.",
    answer:
      "Rich is an AI research analyst that produces cited briefings. It has four modes: a five-bullet quick brief, a structured deep dive, a competitive scan and monitor-and-flag for ongoing topics. Each output leads with the 'so what' for you, cites its sources and states a confidence level.",
    does: [
      ["Quick brief", "Five bullets on a company, person or topic before a call."],
      ["Deep dive", "A structured report with sources, implications and recommended actions."],
      ["Competitive scan", "A comparison table and narrative on who else is in your market and what they charge."],
      ["Monitor and flag", "Watches regulators and topics you care about, for example ATO, ASIC or AUSTRAC updates, and flags what changed."],
      ["Fact-check", "Verifies a claim or statistic before it goes in your deck."],
    ],
    tools: ["Claude web search and research", "Your files and past briefs"],
    boundary: "Rich labels confidence and cites sources so you can check anything that matters before relying on it.",
    faqs: [
      ["Does the AI research analyst cite sources?", "Yes. Every brief lists its sources and a confidence level, and Rich flags anything it could not verify."],
      ["Can it track Australian regulatory changes?", "Yes. A common setup is a monitor on ATO, ASIC, AUSTRAC or industry bodies relevant to your clients."],
    ],
  },
  {
    slug: "ai-automation-builder",
    name: "Bob",
    role: "Tech & Artefact Builder",
    searchName: "AI automation and dashboard builder",
    icon: "code",
    accent: "coral",
    blurb: "Artefacts, automations, dashboards, integrations",
    detail:
      "Builds the things you wish existed: dashboards, calculators, automations and integrations, so you can stay on the high-value work.",
    example: "Turned a messy spreadsheet into a live dashboard.",
    answer:
      "Bob is an AI builder that designs and ships working tools: Claude artifacts, dashboards, calculators, document templates, automations and tool integrations. Every build goes through four gates (understand, design, build, deploy) and nothing ships until you approve it.",
    does: [
      ["Dashboards and calculators", "Turns a spreadsheet or a process into an interactive tool you can share."],
      ["Automations", "Connects the tools you already use so routine hand-offs happen without you."],
      ["Templates", "Builds the proposal, report or engagement-letter template you keep rebuilding by hand."],
      ["Integrations", "Wires Claude to your systems through connectors and APIs."],
      ["Mobile-first by default", "Everything is built to work on your phone first."],
    ],
    tools: ["Claude artifacts", "Claude connectors and MCP servers", "Zapier", "Excel and Microsoft 365"],
    boundary: "Bob builds to a four-gate approval process. You sign off the design before anything is built and the build before it goes live.",
    faqs: [
      ["Do I need to know how to code?", "No. You describe what you want; Bob designs it, shows you, and builds it once you approve."],
      ["What can the AI builder connect to?", "Anything Claude has a connector for, plus most tools Zapier supports. We set up the connections you need during the build session."],
    ],
  },
  {
    slug: "ai-compliance-assistant",
    name: "Karen",
    role: "Legal & Compliance",
    searchName: "AI legal and compliance assistant",
    icon: "scale",
    accent: "steel",
    blurb: "Contract review, compliance, regulatory boundaries",
    detail:
      "Flags risk early. Reviews contracts, watches compliance and regulatory boundaries, and clears the 'I'll check that later' backlog.",
    example: "Caught a non-compliant clause before a contract was signed.",
    answer:
      "Karen is an AI compliance assistant for Australian businesses. It reviews contracts, engagement letters and NDAs, and answers compliance questions across AML/CTF, ASIC advice boundaries, the ATO, the Privacy Act and professional ethics. Each answer leads with a risk tier (low, medium, high or escalate). Karen is not a lawyer and says when you need one.",
    does: [
      ["Contract review", "Reads a contract before you sign and flags liability, indemnity, IP and termination terms."],
      ["Risk-tiered answers", "Plain-English answer first, then a LOW / MEDIUM / HIGH / ESCALATE rating, then the basis."],
      ["Regulatory boundaries", "AML/CTF obligations, whether something strays into financial advice, contractor vs employee, Privacy Act."],
      ["Engagement letters", "Checks scope, fees and limitation of liability against what you actually agreed."],
      ["Escalation", "Tells you when the question needs a lawyer or registered tax agent, and what to ask them."],
    ],
    tools: ["Your contracts and templates", "Research hand-offs from Rich"],
    boundary: "Karen is not a lawyer and does not give legal advice. It prepares you, flags risk and tells you when to get formal advice.",
    faqs: [
      ["Can an AI review contracts in Australia?", "It can do a first-pass review and flag clauses that need attention. Karen is set up for Australian law and always tells you when a matter needs a qualified lawyer."],
      ["Does Karen replace my lawyer?", "No. It handles the first read and the routine questions so the time you spend with your lawyer goes on the issues that matter."],
    ],
  },
  {
    slug: "ai-chief-of-staff",
    name: "Wally",
    role: "Chief of Staff",
    searchName: "AI chief of staff",
    icon: "network",
    accent: "coral",
    blurb: "Orchestrates the team, routes work, holds context",
    detail:
      "The conductor. Holds context across the whole team, routes work to the right worker and keeps everyone pulling in one direction.",
    example: "Coordinated all five workers to deliver a board pack in a day.",
    answer:
      "Wally is an AI chief of staff that orchestrates the other five workers. You give Wally a goal; it splits the work, routes each part to the right worker in the right order, holds the context between them and reports back on where every workstream stands.",
    does: [
      ["Routing", "Say 'team, …' and Wally decides who does what."],
      ["Sequencing", "Runs multi-step work in order: research, then decision, then build, then compliance check."],
      ["Status across workstreams", "One view of what is in flight, what is blocked and what is waiting on you."],
      ["Team debates", "Gets Sam, Rich and Karen to argue a question from their angles before you decide."],
      ["Hand-offs with context", "Every worker gets the background it needs, so you only explain once."],
    ],
    tools: ["All five workers", "Your Claude projects"],
    boundary: "Wally coordinates. It doesn't make strategic calls (that is Sam) or build things (that is Bob).",
    faqs: [
      ["What does an AI chief of staff do?", "It coordinates. Wally takes a goal, breaks it into tasks, assigns each to the right AI worker and keeps the context so nothing falls between them."],
      ["Do I have to talk to each worker separately?", "No. You can address any worker by name, or just talk to Wally and let it route the work."],
    ],
  },
];
export const workerBySlug = (s) => TEAM.find((w) => w.slug === s);

/* ── Who it's for (each audience gets its own indexable page) ──────────────── */
export const AUDIENCES = [
  {
    slug: "fractional-cfos",
    label: "Fractional CFOs",
    title: "An AI digital team for fractional CFOs",
    h1: "AI digital workers for fractional CFOs",
    answer:
      "A fractional CFO is the advisor, the admin team, the researcher and the compliance officer at once. Digiteam sets up six AI workers on Claude that take the non-billable work: inbox and meeting prep, client research, board-pack builds, contract and compliance checks, and a chief of staff that coordinates them. It costs $3,000 + GST and is live in 2–3 weeks.",
    pains: [
      ["Billable hours, lost", "Every hour on email triage and meeting prep is an hour you can't bill."],
      ["Walking in cold", "Client meetings without a proper brief, because nobody had time to build one."],
      ["Compliance debt", "Regulatory questions parked 'for later' that never get answered."],
      ["Five clients, five contexts", "Switching between clients' numbers, people and deadlines all day."],
    ],
    uses: [
      ["Hulk", "Preps every client meeting with last month's thread, open actions and the numbers."],
      ["Rich", "Briefs you on a prospect's industry, competitors and recent news before the first call."],
      ["Bob", "Turns a client's management accounts into a board-pack dashboard."],
      ["Karen", "Checks your engagement letter's scope and limitation of liability, and flags AFSL and AML/CTF boundaries."],
      ["Sam", "Pressure-tests a client's capital-raise story before it goes to investors."],
      ["Wally", "Runs the month-end pack across all of it."],
    ],
  },
  {
    slug: "consultants",
    label: "Consultants & advisors",
    title: "An AI digital team for independent consultants",
    h1: "AI digital workers for independent consultants",
    answer:
      "Independent consultants and advisors lose billable time to admin, research and proposal writing. Digiteam sets up six AI workers on Claude, each shaped to how you work: an ops assistant, a strategy sparring partner, a research analyst, a builder, a compliance checker and a chief of staff. It costs $3,000 + GST, takes three remote sessions, and you own the setup.",
    pains: [
      ["Proposals eat weekends", "Every new opportunity means another proposal written from scratch."],
      ["Research on the fly", "No analyst, so you either research at night or walk in under-prepared."],
      ["Follow-ups slip", "Actions from last week's workshop that never quite get sent."],
      ["AI-curious, time-poor", "You know AI could help, but setting it up properly is its own job."],
    ],
    uses: [
      ["Sam", "Reviews your proposal the way the client's CFO will, before you send it."],
      ["Rich", "Builds the client and industry briefing pack overnight."],
      ["Hulk", "Turns workshop notes into follow-up emails and an action tracker."],
      ["Bob", "Builds the reusable proposal and report templates."],
      ["Karen", "Reads the client's contract and flags the indemnity and IP clauses."],
      ["Wally", "Keeps each engagement's context so you don't re-explain it."],
    ],
  },
  {
    slug: "executives",
    label: "Busy managers & executives",
    title: "An AI digital team for busy executives",
    h1: "AI digital workers for busy managers and executives",
    answer:
      "Managers and executives spend most of their week in meetings, email and follow-ups, with little time left to think. Digiteam puts a six-worker AI team on Claude between you and the noise: inbox triage, meeting briefs, decision support, research, compliance checks and a chief of staff that tracks every workstream.",
    pains: [
      ["Inbox black hole", "Hundreds of emails a week, each one a decision you keep deferring."],
      ["Meeting whiplash", "Back-to-back calls with no time to prep, so you're always half a step behind."],
      ["Follow-ups that rot", "Action items from last week's meeting that never get actioned."],
      ["No time to think", "No space for the strategic work that is actually your job."],
    ],
    uses: [
      ["Hulk", "Sorts the overnight inbox into the six decisions that need you."],
      ["Hulk", "Gives you a one-page brief before every meeting on today's calendar."],
      ["Sam", "Runs a pre-mortem on the plan before the leadership meeting."],
      ["Rich", "Summarises the market and competitor moves you should know about this week."],
      ["Karen", "Flags the policy or privacy issue in a proposal before it goes to the board."],
      ["Wally", "Keeps a running status across your workstreams."],
    ],
  },
  {
    slug: "founders",
    label: "Founders & owners",
    title: "An AI digital team for founders and small-business owners",
    h1: "AI digital workers for founders and small-business owners",
    answer:
      "Founders and small-business owners do the work of a whole team. Digiteam gives you six AI workers on Claude, covering ops, strategy, research, builds, compliance and coordination, for a one-off $3,000 + GST over three months. There's no payroll, super or onboarding, and you own the setup at the end.",
    pains: [
      ["Everything is yours", "Sales, ops, admin, research, legal: it all lands on your desk."],
      ["Can't afford to hire yet", "You need a team but not the payroll, super and onboarding that come with one."],
      ["Context-switching tax", "Jumping between ten jobs a day means none of them get your best."],
      ["Growth on hold", "The big moves wait while you firefight the day-to-day."],
    ],
    uses: [
      ["Hulk", "Runs your inbox and calendar so mornings start with decisions, not admin."],
      ["Sam", "Tests the pricing change or new hire before you commit."],
      ["Rich", "Scans competitors and tells you what they charge."],
      ["Bob", "Builds the quoting calculator or KPI dashboard you keep meaning to make."],
      ["Karen", "Checks the supplier contract and the contractor-vs-employee question."],
      ["Wally", "Keeps the whole thing moving while you're on the tools."],
    ],
  },
];
export const audienceBySlug = (s) => AUDIENCES.find((a) => a.slug === s);

/* ── How it works ──────────────────────────────────────────────────────────── */
export const STEPS = [
  {
    name: "Discovery & design",
    length: "Session 1 · 60–90 min",
    body: "We learn how you work, map your workflows and tools, and design your six-worker team around how you actually operate.",
  },
  {
    name: "Build & deploy",
    length: "Session 2 · 60–90 min",
    body: "We build every worker with its persona, capabilities and tool connections, then test it on real scenarios from your week.",
  },
  {
    name: "Train & handover",
    length: "Session 3 · 60 min",
    body: "We walk you through each worker and hand over full ownership. Support continues to the end of month 3 while you settle in.",
  },
];

/* ── FAQs (pricing page + home; also FAQPage schema) ───────────────────────── */
export const FAQS = [
  [
    "What is an AI digital worker?",
    "An AI digital worker is an AI assistant set up for one job, with its own instructions, knowledge of how you work and access to the tools that job needs. Digiteam workers run on Claude, Anthropic's AI model, inside your own Claude account.",
  ],
  [
    "How much does Digiteam cost?",
    `${money(PRICING.total)} + GST (${money(inclGst(PRICING.total))} including GST) for the whole ${PRICING.projectMonths}-month project: ${money(PRICING.implementation)} + GST upfront for implementation, including month-1 support, and ${money(PRICING.management)} + GST after month 1 for support in months 2 and 3. Your Claude subscription is separate and billed by Anthropic.`,
  ],
  [
    "Do I need a Claude subscription?",
    "Yes. Your workers run in your own Claude account, on a Pro or Max plan depending on how heavily you'll use them. We help you choose the plan in the discovery session. The subscription is paid directly to Anthropic and isn't included in our fee.",
  ],
  [
    "How long does setup take?",
    `You're live in ${PRICING.liveInWeeks} weeks. Setup is ${PRICING.sessions} remote sessions over Microsoft Teams: discovery and design, build and deploy, and training and handover.`,
  ],
  [
    "Who owns the setup at the end?",
    "You do. The workers live in your Claude account and you keep them after the project ends. There's no ongoing licence fee to us.",
  ],
  [
    "Is my data safe?",
    "Your workers run inside your own Claude account and connect to your tools with your permission. We don't host your data. During setup we walk you through Claude's privacy settings, including whether your chats can be used to improve Anthropic's models, and set them the way you want.",
  ],
  [
    "Do the workers act on their own?",
    "They draft, prepare and recommend. You approve anything that is sent, signed, booked or published.",
  ],
  [
    "Can I change the workers later?",
    "Yes. Months 2 and 3 include a monthly check-in to tune each worker and add capabilities as you go. After that you can keep refining them yourself.",
  ],
  [
    "Is Karen, the compliance worker, giving legal advice?",
    "No. Karen gives you a risk-rated first read and tells you when to get formal advice from a lawyer or registered tax agent. It is not a substitute for either.",
  ],
  [
    "What does it cost compared with hiring?",
    "Digiteam is a one-off $3,000 + GST plus your Claude subscription. A part-time hire is an ongoing wage plus super, leave and onboarding. Digiteam doesn't replace people for judgement-heavy work; it takes the repeatable admin, research and drafting off your desk.",
  ],
];
