// Outside sources a page cites in its text, listed under "Sources" at the end of
// the article and as `citation` in its Article JSON-LD. Citing a primary source
// for a fact (a figure, a definition, a quoted finding) makes a page easier to
// trust and to quote, for readers and for AI answers alike.
//
// Only primary pages that were opened and checked go here, with the fact as it
// appears on them (checked 2026-12-14). `mention` is a word every locale's text
// of the page must contain, so a source is never listed without being used.

export type Source = {
  title: string;
  publisher: string;
  url: string;
  mention: string;
  // Locales whose text cites it (default: all three). A French-only figure or
  // an Indonesian-only vendor price is listed only where the text uses it.
  locales?: readonly string[];
};

const EXCEL_LIMITS: Source = {
  title: "Excel specifications and limits",
  publisher: "Microsoft Support",
  url: "https://support.microsoft.com/en-us/office/excel-specifications-and-limits-1672b34d-7043-467e-8e27-269d656771c3",
  mention: "Microsoft",
};

const PANKO: Source = {
  title: "Spreadsheet Errors: What We Know. What We Think We Can Do",
  publisher: "Raymond R. Panko, arXiv (2008)",
  url: "https://arxiv.org/abs/0802.3457",
  mention: "Panko",
};

const SME_DEFINITION: Source = {
  title: "SME definition",
  publisher: "European Commission",
  url: "https://single-market-economy.ec.europa.eu/smes/sme-fundamentals/sme-definition_en",
  mention: "250",
};

// Checked 2026-12-14 (v3.30.4): the news release names 2025 as the reference
// year and defines small as 10 to 49 and large as 250 or more people.
const EUROSTAT_ERP: Source = {
  title: "Larger enterprises used more e-business apps in 2025",
  publisher: "Eurostat (20 May 2026)",
  url: "https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20260520-1",
  mention: "Eurostat",
};

// Per base, cumulative across tables: Free 1,000, Team 50,000, Business 125,000.
const AIRTABLE_PLANS: Source = {
  title: "Airtable plans overview",
  publisher: "Airtable Help Center",
  url: "https://support.airtable.com/articles/2277136852-airtable-plans-overview",
  mention: "Airtable",
};

// "Up to 20 million cells" for a Google Sheets file (it was 10 million before).
const GOOGLE_SHEETS_LIMITS: Source = {
  title: "Files you can store in Google Drive",
  publisher: "Google Drive Help",
  url: "https://support.google.com/drive/answer/37603?hl=en",
  mention: "Google Sheets",
};

const RIES_MVP: Source = {
  title: "Minimum Viable Product: a guide",
  publisher: "Eric Ries, Startup Lessons Learned (3 August 2009)",
  url: "https://www.startuplessonslearned.com/2009/08/minimum-viable-product-guide.html",
  mention: "Ries",
};

// Third-party price figures, quoted with credit (the owner approved this on
// 2026-12-14). They are other firms' figures, never PRIONATION prices, and the
// pages say so. All checked 2026-12-14.

// "Updated September 21, 2026" (Hannah Hicklen). Based on Clutch's first-party
// reviews by verified clients: custom software projects "typically cost $10,000 -
// $49,999"; average project $132,480.29; usual timeline about 13 months; hire rate
// $25–$49/hour; by country: Australia $100–$149, United States $50–$99, India and
// the Philippines $25–$49 (the table has no Indonesia row).
const CLUTCH_PRICING: Source = {
  title: "Software Development Company Pricing Guide 2026",
  publisher: "Clutch (updated 21 September 2026)",
  url: "https://clutch.co/developers/pricing",
  mention: "Clutch",
};

// Agency article of 6 September 2026, given as orders of magnitude with no data
// source: MVP €30,000–60,000 HT in 8–16 weeks, internal business tool
// €50,000–110,000 HT in 3–5 months, both before TMA; TMA 12–20% of the build a year.
const KOLONELL_COST: Source = {
  title: "Combien coûte un logiciel sur mesure en 2026 ?",
  publisher: "Kolonell (6 September 2026)",
  url: "https://kolonell.com/fr/blog/combien-coute-logiciel-sur-mesure-2026",
  mention: "Kolonell",
};

// "Tarifs développeur logiciel | 37 €": the average hourly rate proposed by the
// platform's freelance developers, "à titre purement informatif". No date shown.
const CODEUR_RATES: Source = {
  title: "Combien coûte le développement d'un logiciel ?",
  publisher: "Codeur.com",
  url: "https://www.codeur.com/pages/combien-coute-developpement-logiciel",
  mention: "Codeur",
};

// Prices follow the visitor's country. From Indonesia: Standard Rp 137,500 per user
// per month billed yearly (Rp 170,000 monthly), discount for 12 months on initial
// users. "All our plans include unlimited support, hosting and maintenance."
// Implementation (project management, business needs analysis, data import,
// customizations, training) is separate: Success Packs under 50 employees, a
// partner above. Only the Indonesian page quotes a figure.
const ODOO_PRICING: Source = {
  title: "Odoo pricing",
  publisher: "Odoo",
  url: "https://www.odoo.com/pricing",
  mention: "Odoo",
};

// Published ERP and accounting prices, read on each vendor's own pricing page on
// 2026-12-26. Microsoft: "$80.00 user/month, paid yearly" (Essentials), Premium
// $110.00 on the US page; "69,30 € HT utilisateur/mois, paiement annuel" and
// Premium 95,30 € HT on the French page; prices "may not be reflective of actual
// list price due to currency, country, and regional variant factors".
const BC_PRICING_US: Source = {
  title: "Dynamics 365 Business Central pricing",
  publisher: "Microsoft",
  url: "https://www.microsoft.com/en-us/dynamics-365/products/business-central/pricing",
  mention: "Business Central",
  locales: ["en", "id"],
};
const BC_PRICING_FR: Source = {
  title: "Tarifs de Dynamics 365 Business Central",
  publisher: "Microsoft",
  url: "https://www.microsoft.com/fr-fr/dynamics-365/products/business-central/pricing",
  mention: "Business Central",
  locales: ["fr"],
};
// "À partir de 45,83€ HT / mois" (Gestion Commerciale ACTIV), PRO from 85 €,
// ELITE "Sur devis". EBP Gestion Commerciale is commercial management and
// invoicing software, not a full ERP; the guide's table labels it that way.
const EBP_PRICING: Source = {
  title: "Logiciel de facturation et gestion commerciale",
  publisher: "EBP",
  url: "https://www.ebp.com/logiciel-facturation/",
  mention: "EBP",
  locales: ["fr"],
};
// "Rp 333,000 /bulan" (Paket Dasar Accurate: 1 data usaha, 1 user), "Harga sudah
// termasuk PPN 11%"; add-ons such as Manufaktur Rp 2,22 Juta and POS Rp 222.000
// per month.
const ACCURATE_PRICING: Source = {
  title: "Harga Accurate Online",
  publisher: "Accurate",
  url: "https://accurate.id/harga/",
  mention: "Accurate",
  locales: ["id"],
};
// Essentials Rp399.000 (3 users) and Plus Rp899.000 (5 users) list prices, with
// lower first-contract prices shown beside them; Jurnal 360 "Diskusi dengan kami".
const JURNAL_PRICING: Source = {
  title: "Harga Jurnal",
  publisher: "Mekari Jurnal",
  url: "https://www.jurnal.id/id/harga/",
  mention: "Jurnal",
  locales: ["id"],
};

// "78 % ont des projets numériques pour 2026-2027"; "La réforme de la
// facturation électronique arrive en tête de leurs priorités (39 %)", then buying
// software 26 %. Survey of "plus 9 000 entreprises", published 28 September 2026
// (DGE press page, checked 2026-12-26). The francenum.gouv.fr report page could
// not be read, so its other figures are not used.
const FRANCE_NUM_2026: Source = {
  title: "Baromètre France Num 2026",
  publisher: "Direction générale des Entreprises (28 September 2026)",
  url: "https://www.entreprises.gouv.fr/espace-presse/barometre-france-num-2026-quatre-tpe-pme-sur-dix-utilisent-desormais-lintelligence",
  mention: "France Num",
  locales: ["fr"],
};

// Keyed by "<section>/<slug>".
export const PAGE_SOURCES: Record<string, Source[]> = {
  "guides/turn-excel-spreadsheet-into-web-app": [EXCEL_LIMITS, PANKO, GOOGLE_SHEETS_LIMITS],
  "guides/replace-excel-with-web-app": [PANKO, GOOGLE_SHEETS_LIMITS, AIRTABLE_PLANS],
  "guides/custom-software-for-small-business": [SME_DEFINITION, CLUTCH_PRICING],
  "guides/custom-operations-system-cost": [CLUTCH_PRICING, KOLONELL_COST, CODEUR_RATES],
  "guides/custom-software-development-steps": [CLUTCH_PRICING, KOLONELL_COST],
  "guides/fixed-price-vs-hourly-custom-software": [CLUTCH_PRICING, CODEUR_RATES],
  "guides/erp-cost-for-small-business": [ODOO_PRICING, BC_PRICING_US, BC_PRICING_FR, EBP_PRICING, ACCURATE_PRICING, JURNAL_PRICING],
  "guides/erp-or-custom-software-for-small-business": [SME_DEFINITION, EUROSTAT_ERP, FRANCE_NUM_2026],
  "guides/custom-erp-for-small-business": [EUROSTAT_ERP],
  "guides/move-off-airtable-to-your-own-system": [AIRTABLE_PLANS],
  "guides/mvp-first-version-of-your-system": [RIES_MVP],
};

export function sourcesFor(section: string, slug: string, locale?: string): Source[] {
  const list = PAGE_SOURCES[`${section}/${slug}`] ?? [];
  return locale ? list.filter((s) => !s.locales || s.locales.includes(locale)) : list;
}
