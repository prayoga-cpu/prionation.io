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

// Keyed by "<section>/<slug>".
export const PAGE_SOURCES: Record<string, Source[]> = {
  "guides/turn-excel-spreadsheet-into-web-app": [EXCEL_LIMITS, PANKO],
  "guides/replace-excel-with-web-app": [PANKO],
  "guides/custom-software-for-small-business": [SME_DEFINITION],
  "guides/erp-or-custom-software-for-small-business": [SME_DEFINITION],
};

export function sourcesFor(section: string, slug: string): Source[] {
  return PAGE_SOURCES[`${section}/${slug}`] ?? [];
}
