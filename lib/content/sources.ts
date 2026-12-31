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

// v3.32.0: every page below was opened on 2026-12-30. The prices belong to these
// companies, never to PRIONATION, and the text says so.
const SOLGURUZ_CRM: Source = {
  title: "Custom CRM Development Cost",
  publisher: "SolGuruz (28 December 2026)",
  url: "https://solguruz.com/blog/crm-development-cost/",
  mention: "SolGuruz",
};
const GALAXY_CRM: Source = {
  title: "Custom CRM Development Cost",
  publisher: "Galaxy Weblinks",
  url: "https://www.galaxyweblinks.com/blog/custom-crm-development-cost",
  mention: "Galaxy Weblinks",
};
const SALESFORCE_PRICING: Source = {
  title: "Small business pricing",
  publisher: "Salesforce",
  url: "https://www.salesforce.com/small-business/pricing/",
  mention: "Salesforce",
};
const HUBSPOT_PRICING: Source = {
  title: "Sales Hub pricing",
  publisher: "HubSpot",
  url: "https://www.hubspot.com/pricing/sales",
  mention: "HubSpot",
};
const CODEUR_CRM: Source = {
  title: "Tarif d'un développeur CRM",
  publisher: "Codeur.com",
  url: "https://www.codeur.com/developpeur/crm/tarif",
  mention: "Codeur",
  locales: ["fr"],
};
const ZOHO_INVENTORY: Source = {
  title: "Zoho Inventory pricing",
  publisher: "Zoho",
  url: "https://www.zoho.com/inventory/pricing/",
  mention: "Zoho Inventory",
};
const INFLOW_PRICING: Source = {
  title: "inFlow pricing",
  publisher: "inFlow Inventory",
  url: "https://www.inflowinventory.com/software-pricing",
  mention: "inFlow",
};
const CLEVEROAD_INVENTORY: Source = {
  title: "Inventory Management Software Development",
  publisher: "Cleveroad",
  url: "https://www.cleveroad.com/blog/inventory-management-software-development/",
  mention: "Cleveroad",
};
const CALENDLY_PRICING: Source = {
  title: "Calendly pricing",
  publisher: "Calendly",
  url: "https://calendly.com/pricing",
  mention: "Calendly",
};
const SIMPLYBOOK_PRICING: Source = {
  title: "SimplyBook.me pricing",
  publisher: "SimplyBook.me",
  url: "https://simplybook.me/en/pricing",
  mention: "SimplyBook.me",
};
const DEPUTY_PRICING: Source = {
  title: "Deputy pricing",
  publisher: "Deputy",
  url: "https://www.deputy.com/pricing",
  mention: "Deputy",
};
const SKELLO_PRICING: Source = {
  title: "Tarifs Skello",
  publisher: "Skello",
  url: "https://www.skello.io/tarifs",
  mention: "Skello",
};
const SUITEDASH_PRICING: Source = {
  title: "SuiteDash pricing",
  publisher: "SuiteDash",
  url: "https://suitedash.com/pricing/",
  mention: "SuiteDash",
};
const SOFTR_PRICING: Source = {
  title: "Softr pricing",
  publisher: "Softr",
  url: "https://www.softr.io/pricing",
  mention: "Softr",
};
const ASSEMBLY_PRICING: Source = {
  title: "Assembly pricing",
  publisher: "Assembly",
  url: "https://assembly.com/pricing",
  mention: "Assembly",
};
const SCIENCESOFT_PORTAL: Source = {
  title: "Customer Portal: costs and features",
  publisher: "ScienceSoft",
  url: "https://www.scnsoft.com/web-portals/customer",
  mention: "ScienceSoft",
};
const FR_EINVOICING: Source = {
  title: "Facturation électronique des entreprises",
  publisher: "Service-Public.fr (Entreprendre)",
  url: "https://entreprendre.service-public.gouv.fr/actualites/A15683",
  mention: "2027",
};
const FR_VAT_2027: Source = {
  title: "Suppression du régime simplifié de TVA au 1er janvier 2027",
  publisher: "Service-Public.fr (Entreprendre)",
  url: "https://entreprendre.service-public.gouv.fr/actualites/A19171",
  mention: "2027",
};
const FR_NAF_2025: Source = {
  title: "Vers une nouvelle nomenclature : la NAF 2025",
  publisher: "Insee",
  url: "https://www.insee.fr/fr/information/8181066",
  mention: "APE",
};
const FR_PLATFORMS: Source = {
  title: "Facturation électronique et plateformes agréées",
  publisher: "impots.gouv.fr",
  url: "https://www.impots.gouv.fr/facturation-electronique-et-plateformes-agreees",
  mention: "2027",
};
const DE_EINVOICING: Source = {
  title: "E-Rechnung",
  publisher: "IHK Region Stuttgart",
  url: "https://www.ihk.de/stuttgart/fuer-unternehmen/recht-und-steuern/steuerrecht/umsatzsteuer-verbrauchssteuer/umsatzsteuer-national/e-rechnung-5784882",
  mention: "800",
};
const EU_AI_ACT: Source = {
  title: "AI Act: regulatory framework",
  publisher: "European Commission",
  url: "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai",
  mention: "2027",
};
const EU_AI_TIMELINE: Source = {
  title: "AI Act implementation timeline",
  publisher: "European Commission, AI Act Service Desk",
  url: "https://ai-act-service-desk.ec.europa.eu/en/ai-act/timeline/timeline-implementation-eu-ai-act",
  mention: "2026",
};
const WINDOWS_10_ESU: Source = {
  title: "Windows 10 Extended Security Updates",
  publisher: "Microsoft",
  url: "https://www.microsoft.com/en-us/windows/extended-security-updates",
  mention: "Windows 10",
};
const UK_MTD: Source = {
  title: "Making Tax Digital for Income Tax Self Assessment",
  publisher: "GOV.UK",
  url: "https://www.gov.uk/government/publications/extension-of-making-tax-digital-for-income-tax-self-assessment-to-sole-traders-and-landlords/making-tax-digital-for-income-tax-self-assessment-for-sole-traders-and-landlords",
  mention: "Making Tax Digital",
};

const SP_FACTURE: Source = {
  title: "Mentions obligatoires sur une facture",
  publisher: "Service Public Entreprendre",
  url: "https://entreprendre.service-public.gouv.fr/vosdroits/F31808",
  mention: "Service Public",
  locales: ["fr"],
};

const SP_CONGES: Source = {
  title: "Congés payés du salarié dans le secteur privé",
  publisher: "Service Public",
  url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2258",
  mention: "Service Public",
  locales: ["fr"],
};

const SP_BAREME: Source = {
  title: "Frais professionnels : les barèmes kilométriques 2026 sont disponibles",
  publisher: "Service Public",
  url: "https://www.service-public.gouv.fr/particuliers/actualites/A14686",
  mention: "barème kilométrique",
  locales: ["fr"],
};

const ID_HOLIDAYS_2027: Source = {
  title: "Pemerintah Tetapkan 18 Hari Libur Nasional dan 8 Cuti Bersama Tahun 2027",
  publisher: "Kemenko PMK",
  url: "https://kemenkopmk.go.id/node/6444",
  mention: "18 hari libur nasional",
  locales: ["id"],
};

// Read 2026-12-30: who owns commissioned code.
const UK_COPYRIGHT: Source = {
  title: "Copyright, Designs and Patents Act 1988, section 90",
  publisher: "legislation.gov.uk",
  url: "https://www.legislation.gov.uk/ukpga/1988/48/section/90",
  mention: "Copyright, Designs and Patents Act 1988",
  locales: ["en"],
};

const FR_CPI: Source = {
  title: "Article L131-3 du Code de la propriété intellectuelle",
  publisher: "marche-public.fr",
  url: "https://marche-public.fr/Marches-publics/Textes/Codes/CPI/CPI_article_131_3.htm",
  mention: "L131-3",
  locales: ["en", "fr"],
};

const ID_HAK_CIPTA: Source = {
  title: "Undang-Undang Nomor 28 Tahun 2014 tentang Hak Cipta",
  publisher: "JDIH BPK",
  url: "https://peraturan.bpk.go.id/Details/38690/uu-no-28-tahun-2014",
  mention: "2014",
  locales: ["en", "id"],
};

// Read 2026-12-30: AI app builders and how buyers use AI assistants.
const LOVABLE_PRICING: Source = {
  title: "Lovable pricing",
  publisher: "Lovable",
  url: "https://lovable.dev/pricing",
  mention: "Lovable",
};

const LOVABLE_SECURITY: Source = {
  title: "Security overview",
  publisher: "Lovable documentation",
  url: "https://docs.lovable.dev/features/security",
  mention: "Lovable",
};

const BOLT_PRICING: Source = {
  title: "Bolt pricing",
  publisher: "Bolt",
  url: "https://bolt.new/pricing",
  mention: "Bolt",
};

const REPLIT_PRICING: Source = {
  title: "Replit pricing",
  publisher: "Replit",
  url: "https://replit.com/pricing",
  mention: "Replit",
};

const BASE44_PRICING: Source = {
  title: "Base44 pricing",
  publisher: "Base44",
  url: "https://base44.com/pricing",
  mention: "Base44",
};

const VERACODE_AI: Source = {
  title: "2025 GenAI Code Security Report",
  publisher: "Veracode",
  url: "https://www.veracode.com/blog/genai-code-security-report/",
  mention: "Veracode",
};

const WYNTER_AI: Source = {
  title: "How B2B Buyers Research Vendors with AI (2026 study)",
  publisher: "Wynter",
  url: "https://wynter.com/research/how-b2b-buyers-research-vendors-with-ai",
  mention: "Wynter",
};

// Keyed by "<section>/<slug>".
export const PAGE_SOURCES: Record<string, Source[]> = {
  "guides/turn-excel-spreadsheet-into-web-app": [EXCEL_LIMITS, PANKO, GOOGLE_SHEETS_LIMITS],
  "guides/replace-excel-with-web-app": [PANKO, GOOGLE_SHEETS_LIMITS, AIRTABLE_PLANS],
  "guides/custom-software-for-small-business": [SME_DEFINITION, CLUTCH_PRICING],
  "guides/custom-operations-system-cost": [CLUTCH_PRICING, KOLONELL_COST, CODEUR_RATES],
  "guides/custom-software-development-steps": [CLUTCH_PRICING, KOLONELL_COST],
  "guides/build-business-software-with-ai": [VERACODE_AI, LOVABLE_PRICING, BOLT_PRICING, REPLIT_PRICING, BASE44_PRICING, LOVABLE_SECURITY],
  "guides/choose-custom-software-development-company": [WYNTER_AI, UK_COPYRIGHT, FR_CPI, ID_HAK_CIPTA, { ...CLUTCH_PRICING, locales: ["en", "id"] }, { ...CODEUR_RATES, locales: ["fr"] }],
  "guides/fixed-price-vs-hourly-custom-software": [CLUTCH_PRICING, CODEUR_RATES],
  "guides/erp-cost-for-small-business": [ODOO_PRICING, BC_PRICING_US, BC_PRICING_FR, EBP_PRICING, ACCURATE_PRICING, JURNAL_PRICING],
  "guides/erp-or-custom-software-for-small-business": [SME_DEFINITION, EUROSTAT_ERP, FRANCE_NUM_2026],
  "guides/custom-erp-for-small-business": [EUROSTAT_ERP],
  "guides/move-off-airtable-to-your-own-system": [AIRTABLE_PLANS],
  "guides/mvp-first-version-of-your-system": [RIES_MVP],
  "guides/business-software-trends-2027": [FR_EINVOICING, FR_VAT_2027, FR_NAF_2025, DE_EINVOICING, WINDOWS_10_ESU, EU_AI_ACT, EU_AI_TIMELINE, UK_MTD],
  "guides/e-invoicing-2027": [FR_EINVOICING, FR_VAT_2027, FR_PLATFORMS, DE_EINVOICING],
  "systems/custom-crm": [SOLGURUZ_CRM, GALAXY_CRM, SALESFORCE_PRICING, HUBSPOT_PRICING, CODEUR_CRM],
  "systems/custom-inventory-system": [ZOHO_INVENTORY, INFLOW_PRICING, CLEVEROAD_INVENTORY],
  "systems/custom-scheduling-system": [CALENDLY_PRICING, SIMPLYBOOK_PRICING, DEPUTY_PRICING, SKELLO_PRICING],
  "systems/custom-client-portal": [SUITEDASH_PRICING, SOFTR_PRICING, ASSEMBLY_PRICING, SCIENCESOFT_PORTAL],
  "templates/invoice-template": [SP_FACTURE],
  "templates/leave-tracker-template": [SP_CONGES, ID_HOLIDAYS_2027],
  "templates/expense-report-template": [SP_BAREME],
};

export function sourcesFor(section: string, slug: string, locale?: string): Source[] {
  const list = PAGE_SOURCES[`${section}/${slug}`] ?? [];
  return locale ? list.filter((s) => !s.locales || s.locales.includes(locale)) : list;
}
