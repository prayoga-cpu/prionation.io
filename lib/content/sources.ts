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

// Keyed by "<section>/<slug>".
export const PAGE_SOURCES: Record<string, Source[]> = {
  "guides/turn-excel-spreadsheet-into-web-app": [EXCEL_LIMITS, PANKO, GOOGLE_SHEETS_LIMITS],
  "guides/replace-excel-with-web-app": [PANKO, GOOGLE_SHEETS_LIMITS, AIRTABLE_PLANS],
  "guides/custom-software-for-small-business": [SME_DEFINITION],
  "guides/erp-or-custom-software-for-small-business": [SME_DEFINITION, EUROSTAT_ERP],
  "guides/custom-erp-for-small-business": [EUROSTAT_ERP],
  "guides/move-off-airtable-to-your-own-system": [AIRTABLE_PLANS],
  "guides/mvp-first-version-of-your-system": [RIES_MVP],
};

export function sourcesFor(section: string, slug: string): Source[] {
  return PAGE_SOURCES[`${section}/${slug}`] ?? [];
}
