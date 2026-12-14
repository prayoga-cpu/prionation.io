// Central SEO/site constants. Single source of truth for the production origin,
// brand identity, social profiles, and the pricing offers used in JSON-LD.
// Change SITE_URL here if the canonical origin ever changes (www vs apex).

export const SITE_URL = "https://www.prionation.io";
export const SITE_NAME = "PRIONATION.io";

const BRAND_SUFFIX = " · PRIONATION";
// Google shows about 60 characters of a title and prints the site name above
// each result anyway, so a title longer than 65 characters drops its brand
// suffix rather than having its own words cut off. Social cards keep the full
// title (v3.30.7 audit: 58 titles were over 70 characters).
export function serpTitle(title: string): string {
  return title.length > 65 && title.endsWith(BRAND_SUFFIX)
    ? title.slice(0, -BRAND_SUFFIX.length)
    : title;
}
export const LEGAL_NAME = "PRIORITY FOUNDATION";
export const CONTACT_EMAIL = "consult@prionation.io";
export const FOUNDING_DATE = "2026";

// Sales WhatsApp line (Evan Cao, CRO, Paris). WHATSAPP_NUMBER is the wa.me
// form (country code + number, digits only); WHATSAPP_DISPLAY is for humans.
export const WHATSAPP_NUMBER = "33781732386";
export const WHATSAPP_DISPLAY = "+33 7 81 73 23 86";
// Same number in French national format, for French copy (tel: links use the
// international form).
export const PHONE_DISPLAY_FR = "07 81 73 23 86";
export const PHONE_TEL = "+33781732386";

// Publisher identity for the legal notice (app/[locale]/mentions-legales). Only
// verified facts go here; null fields are not rendered. Fill in the legal form,
// registration number and registered address as soon as they are confirmed —
// French law (LCEN art. 1-1) expects them on a site that targets France.
export const LEGAL_ENTITY: {
  name: string;
  legalForm: string | null;
  registration: string | null;
  address: string | null;
  publicationDirector: string;
} = {
  name: LEGAL_NAME,
  legalForm: null,
  registration: null,
  address: null,
  publicationDirector: "Darwin Prayoga",
};

// Host of the site (LCEN art. 1-1 also requires naming it). Address as published
// in Vercel's privacy policy, checked 2026-10-14.
export const HOSTING_PROVIDER = {
  name: "Vercel Inc.",
  address: "440 N Barranca Avenue #4133, Covina, CA 91723, United States",
  website: "https://vercel.com",
};

// Stable @id anchors so every JSON-LD block — site-wide (components/JsonLd.tsx)
// and per-page (ContentArticle/AnchorPage/Glossary) — references ONE shared
// Organization/WebSite node instead of re-declaring anonymous duplicates. This
// lets Google/AI answer engines merge the brand into a single high-confidence
// entity across all pages. Anchors are fragments on SITE_URL (no new routes).
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const SOCIAL_LINKS = [
  "https://www.linkedin.com/company/prionation-io",
  "https://www.instagram.com/prionation.io",
  "https://github.com/prayoga-cpu",
];

// Leadership — drives Person/founder JSON-LD (helps machines tie the brand to
// real people). Kept in sync with the Foundation section + public LinkedIn URLs.
export const TEAM = [
  {
    name: "Darwin Prayoga",
    jobTitle: "Founder & CEO",
    linkedin: "https://www.linkedin.com/in/darwinprayoga",
    isFounder: true,
  },
  {
    name: "Evan Cao",
    jobTitle: "Chief Revenue Officer",
    linkedin: "https://www.linkedin.com/in/evan-cao-52282bb6",
    isFounder: false,
  },
] as const;

// Offers (locale-independent) — mirrors the Pricing section + llms.txt. Only the
// Blueprint Sprint has a public price (EUR); MVP Launch and Development Partner
// are quoted after the demo, so they carry none.
export const OFFERS = [
  {
    name: "Blueprint Sprint",
    price: "300",
    description:
      "2 weeks. A blueprint, a roadmap and a working demo. The fee counts toward the MVP.",
  },
  {
    name: "MVP Launch",
    description:
      "1 month, fixed price given after the demo. System set up, tools connected, first version launched.",
  },
  {
    name: "Development Partner",
    description:
      "3 to 6 months, billed monthly. Support, fixes from feedback and new features.",
  },
] as const;
