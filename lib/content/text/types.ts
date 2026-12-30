// Shape of the cluster-page content merged into next-intl under the "Pages"
// namespace (see i18n/request.ts). Authoring lives in en.ts / fr.ts / id.ts.

export type PageContent = {
  navLabel: string;
  seoTitle: string;
  metaDescription: string;
  badge: string;
  tldr: string;
  h1: string;
  intro: string[];
  sections: { h2: string; body: string[]; table?: { head: string[]; rows: string[][] } }[];
  faq: { q: string; a: string }[];
  // Optional attributed quote (showcases only). Real, confirmed quotes only.
  quote?: { text: string; name: string; role: string };
};

export type SectionContent = Record<string, PageContent>;

export type CommonContent = {
  backToHome: string;
  faqTitle: string;
  ctaTitle: string;
  ctaBody: string;
  ctaButton: string;
  midCtaText: string;
  midCtaLink: string;
  anchorLabel: string;
};

export type LocalePages = {
  common: CommonContent;
  showcases?: SectionContent;
  frameworks?: SectionContent;
  guides?: SectionContent;
  intelligence?: SectionContent;
  systems?: SectionContent;
  templates?: SectionContent;
};
