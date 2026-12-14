// Render-time contextual internal links for cluster-article bodies. Each entry
// maps a canonical phrase (per locale) to a destination page; ContentArticle
// wraps the FIRST occurrence of each phrase (document order, once per article)
// in a localized <Link>, skipping self-links.
//
// Why render-time instead of marking up the copy: the bodies are plain string[]
// (no markdown/JSX), and this keeps them that way. The failure mode is safe — a
// phrase that does not appear simply yields no link, so imperfect phrasing can
// never break a page. Phrases were chosen from high-frequency, unambiguous terms
// that actually occur in each locale's content.

export type Interlink = { href: string; phrases: Record<string, string[]> };

export const INTERLINKS: Interlink[] = [
  {
    href: "/ai-product-engineering-for-mid-market-companies/glossary",
    phrases: {
      en: ["golden dataset", "golden set"],
      fr: ["jeu de données de référence"],
      id: ["dataset acuan", "golden dataset", "golden set"],
    },
  },
  {
    href: "/guides/custom-erp-for-small-business",
    phrases: { en: ["custom ERP"], fr: ["ERP sur mesure"], id: ["ERP custom"] },
  },
  {
    href: "/guides/replace-excel-with-web-app",
    phrases: {
      en: ["spreadsheet-to-app converter", "spreadsheet to app converter"],
      fr: ["convertisseur de tableur"],
      id: ["konverter spreadsheet"],
    },
  },
  {
    href: "/guides/erp-cost-for-small-business",
    phrases: { en: ["cost of an ERP"], fr: ["coût d'un ERP"], id: ["biaya ERP"] },
  },
];
