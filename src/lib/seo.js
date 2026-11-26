/* Structured data (JSON-LD) builders. Fed from site.js so prices and facts never drift. */
import { SITE, PRICING, TEAM, STEPS, abs } from "./site.js";

const ORG_ID = SITE.url + "/#org";
const PERSON_ID = SITE.url + "/about#lance-rubin";

export const orgJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": ORG_ID,
  name: SITE.name,
  legalName: SITE.legalName,
  ...(SITE.abn ? { taxID: SITE.abn } : {}),
  url: abs("/"),
  logo: SITE.url + "/icon-512.png",
  image: SITE.url + "/og.png",
  description: SITE.description,
  email: SITE.email,
  telephone: SITE.phone,
  address: { "@type": "PostalAddress", streetAddress: SITE.street, postalCode: SITE.postcode, addressLocality: SITE.locality, addressRegion: SITE.region, addressCountry: SITE.country },
  areaServed: [{ "@type": "Country", name: "Australia" }, { "@type": "Country", name: "New Zealand" }],
  founder: { "@id": PERSON_ID },
  parentOrganization: { "@type": "Organization", name: SITE.legalName, url: "https://www.modelcitizn.com" },
  sameAs: SITE.sameAs,
  knowsAbout: ["AI digital workers", "Claude", "AI agents for professional services", "Workflow automation", "Fractional CFO practice"],
});

/* WebSite: tells search and AI engines the site's name and who publishes it */
export const websiteJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": SITE.url + "/#website",
  name: SITE.name,
  url: SITE.url + "/",
  inLanguage: "en-AU",
  publisher: { "@id": ORG_ID },
});

/* The home-page explainer video. uploadDate = when the video was first published (added to the original site, 8 Jun 2026). */
export const explainerVideoJsonLd = ({ description, transcript } = {}) => ({
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: "Digiteam explainer: see your AI team in action",
  description: description || "How Digiteam's six AI workers split a working week between them, and where you stay in charge.",
  thumbnailUrl: SITE.url + "/media/digiteam-explainer-poster.jpg",
  contentUrl: SITE.url + "/media/digiteam-explainer.mp4",
  embedUrl: SITE.url + "/",
  uploadDate: "2026-06-08",
  duration: "PT47S",
  inLanguage: "en-AU",
  publisher: { "@id": ORG_ID },
  ...(transcript ? { transcript } : {}),
});

export const serviceJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Digiteam AI digital team setup",
  serviceType: "AI digital worker implementation",
  provider: { "@id": ORG_ID },
  areaServed: "AU",
  description: `Done-for-you setup of six AI digital workers on Claude (${TEAM.map((w) => `${w.name}, ${w.searchName}`).join("; ")}), delivered in ${PRICING.sessions} remote sessions with ${PRICING.projectMonths} months of support.`,
  offers: {
    "@type": "Offer",
    price: PRICING.total.toFixed(2),
    priceCurrency: PRICING.currency,
    priceSpecification: { "@type": "PriceSpecification", price: PRICING.total.toFixed(2), priceCurrency: PRICING.currency, valueAddedTaxIncluded: false },
    description: `$${PRICING.implementation} + GST implementation (incl. month-1 support) and $${PRICING.management} + GST support for months 2–3. Claude subscription not included.`,
    url: abs("/pricing"),
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "The six workers",
    itemListElement: TEAM.map((w) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: `${w.name}: ${w.searchName}`, description: w.answer, url: abs(`/team/${w.slug}`) } })),
  },
});

export const personJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": PERSON_ID,
  name: SITE.founder.name,
  honorificSuffix: SITE.founder.credentials,
  jobTitle: "Founder, Digiteam; CEO, Model Citizn and EXL Cloud",
  worksFor: { "@id": ORG_ID },
  url: abs("/about"),
  sameAs: [SITE.founder.linkedin, "https://www.modelcitizn.com", "https://maven.com/modelcitizn"].filter(Boolean),
  alumniOf: ["PwC", "KPMG", "Investec", "National Australia Bank"].map((name) => ({ "@type": "Organization", name })),
  hasCredential: [{ "@type": "EducationalOccupationalCredential", credentialCategory: "Professional designation", name: "Chartered Accountant (CA ANZ)" }],
  knowsAbout: ["Financial modelling", "AI for accountants", "Claude", "Fractional CFO services", "Excel"],
});

export const faqJsonLd = (items) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});

export const breadcrumbJsonLd = (crumbs) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(path) })),
});

export const howToJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How Digiteam sets up your AI digital team",
  totalTime: "P3W",
  estimatedCost: { "@type": "MonetaryAmount", currency: PRICING.currency, value: PRICING.total },
  step: STEPS.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: `${s.body} (${s.length})` })),
});

export const articleJsonLd = ({ title, description, path, date, updated }) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: title,
  description,
  url: abs(path),
  mainEntityOfPage: abs(path),
  datePublished: date.toISOString().slice(0, 10),
  dateModified: (updated || date).toISOString().slice(0, 10),
  author: { "@id": PERSON_ID, "@type": "Person", name: SITE.founder.name },
  publisher: { "@id": ORG_ID },
  image: SITE.url + "/og.png",
  inLanguage: "en-AU",
});

export const clip = (s, n = 158) => {
  const t = String(s).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  if (t.length <= n) return t;
  const cut = t.slice(0, n - 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.\s—-]+$/, "") + "…";
};
