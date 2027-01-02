// Static content manifest — single source of truth for cluster-page metadata.
// Consumed by app/sitemap.ts (and, once the routes ship, by generateMetadata /
// generateStaticParams / the footer). Publishing flow: flip `status` to
// "published" + set publishedAt/updatedAt -> commit -> deploy. A draft page is
// excluded from the sitemap and (when routes exist) from the static build.
//
// Adapted to this codebase: lives in lib/content (no src/), routes are
// /[locale]/<section>/<slug>, locales come from i18n/routing.

export type PageStatus = "draft" | "published";
export type PageSection =
  | "showcases"
  | "frameworks"
  | "guides"
  | "intelligence"
  | "systems"
  | "templates";
export type PageAudience = "cto" | "coo" | "ceo" | "owner" | "mixed";
export type SchemaType = "TechArticle" | "CaseStudy" | "HowTo" | "Article";

export interface PageMeta {
  slug: string;
  section: PageSection;
  status: PageStatus;
  seoTitle: string;
  metaDescription: string;
  ogTitle: string;
  audience: PageAudience;
  schema: SchemaType;
  publishedAt: string; // ISO date string, empty while draft
  updatedAt: string;
  sitemapPriority: number;
  changeFreq: "weekly" | "monthly";
  tier1Keywords: [string, string, string];
  interlinkTo: string[];
  // Tags pages created by the automated content-loop. Lets the kill-switch
  // (CONTENT_LOOP_KILL=1) bulk-unpublish all loop output in one env toggle,
  // and lets reporting separate loop pages from hand-authored ones.
  loopGenerated?: boolean;
}

export const ANCHOR_PATH = "/ai-product-engineering-for-mid-market-companies";

// Real owned case-study images for showcase Articles (files in public/work/).
// Slug→file is intentionally NOT 1:1 ("the-lead-agent" → lead-agent.png), so the
// mapping is explicit, not derived. Single source of truth shared by the
// homepage tiles (components/sections/SelectedWork.tsx), the /start hero + work
// cards (components/sales/SalesPage.tsx) and the showcase Article JSON-LD image
// (components/content/ContentArticle.tsx) so they can't drift. When swapping an
// image, give the new file a new name: /_next/image caches by URL, so reusing a
// filename keeps serving the old optimized copy until the cache expires.
// More than one image turns the showcase into a slideshow
// (components/ui/ShowcaseSlideshow.tsx), in this order; alt text for every image
// after the first lives in messages/*.json → ShowcaseImages.<slug>.
// Epidom (our own product): website → phone ordering → POS → Store Dashboard →
// Claude connector, captured from epidom.fr and its read-only demo café (sample
// data) on 2026-11-25. Expedion × Expeditop: the Expeditop homepage and three
// "Inside the app" frames from expeditop.fr (the client's demo account, fictional
// names), the Expedion homepage, two Expedion app frames from the client build
// (test data) and both homepages on phones, captured on 2026-11-25 except the
// app frames (2026-10-16). Serrurier Paris Express and GLVitr'Clean frames are
// captures of public pages (2026-10-16). Sections showing
// figures or claims that can't be verified (Expedion's star line and its banner
// still naming Expeditoo, Epidom's "24h support" line, a response-time badge)
// are cropped out or hidden rather than shown. Raw shots, and why some were not
// used, are listed in the git-ignored private-assets/<slug>/NOTES.md.
export type ShowcaseImages = readonly [string, ...string[]];

export const SHOWCASE_IMAGES: Record<string, ShowcaseImages> = {
  epidom: [
    "/work/epidom-home-2026-11.png",
    "/work/epidom-phone-orders-2026-11.png",
    "/work/epidom-pos-2026-11.png",
    "/work/epidom-store-dashboard-2026-11.png",
    "/work/epidom-claude-connector-2026-11.png",
  ],
  // Slug was "expeditoo" until 2026-12-01; next.config.ts redirects the old URL.
  expeditop: [
    "/work/expeditop-home-2026-11.png",
    "/work/expeditop-app-request-2026-11.png",
    "/work/expeditop-app-offers-2026-11.png",
    "/work/expeditop-app-admin-2026-11.png",
    "/work/expedion-home-2026-11.png",
    "/work/expedion-app-quote-type.png",
    "/work/expedion-app-my-quotes.png",
    "/work/expedion-expeditop-mobile-2026-11.png",
  ],
  "the-lead-agent": ["/work/lead-agent.png"],
  "serrurier-paris-express": [
    "/work/serrurier-home.png",
    "/work/serrurier-tarifs.png",
    "/work/serrurier-mobile.png",
  ],
  "glvitr-clean": [
    "/work/glvitrclean-home.png",
    "/work/glvitrclean-before-after.png",
    "/work/glvitrclean-mobile.png",
  ],
  // Our own app (see lib/content/lab.ts), not client work. The desktop frame is
  // Clipbored's own store screenshot; the other two are its marketing images
  // (the themes one cropped to its two rows of phones). All three are generated
  // from the real app with sample data by its Playwright image run (2026-12-01).
  clipbored: [
    "/work/clipbored-desktop-2026-12.png",
    "/work/clipbored-features-2026-12.png",
    "/work/clipbored-themes-2026-12.png",
  ],
};

export const pages: PageMeta[] = [
  // ── SHOWCASES ─────────────────────────────────────────────────────────────
  {
    slug: "epidom",
    section: "showcases",
    status: "published",
    seoTitle: "Café and restaurant POS used daily by 12 venues: how we built it · PRIONATION",
    metaDescription:
      "Epidom began as one café's broken spreadsheet. Today 12 cafés, bakeries and restaurants in France and Indonesia run orders, stock and staff on it every day.",
    ogTitle: "Café and restaurant POS used daily by 12 venues: how we built it · PRIONATION",
    audience: "mixed",
    schema: "CaseStudy",
    publishedAt: "2026-05-31",
    updatedAt: "2026-12-01",
    sitemapPriority: 0.9,
    changeFreq: "monthly",
    tier1Keywords: [
      "restaurant POS and online ordering software France",
      "MCP connector for POS data Claude",
      "AI product engineering production SaaS",
    ],
    interlinkTo: [
      "/guides/cafe-bakery-restaurant-software",
      ANCHOR_PATH,
      "/guides/scope-system-to-replace-spreadsheets",
      "/systems/custom-inventory-system",
    ],
  },
  {
    slug: "expeditop",
    section: "showcases",
    status: "published",
    seoTitle: "Leaving Airtable and n8n: a transport marketplace's own platform · PRIONATION",
    metaDescription:
      "How a French transport marketplace moved off Airtable and n8n to its own platform, with Stripe payments and an AI request form. About 70 updates, Sep to Nov 2026.",
    ogTitle: "Leaving Airtable and n8n: a transport marketplace's own platform · PRIONATION",
    audience: "mixed",
    schema: "CaseStudy",
    publishedAt: "2026-05-31",
    updatedAt: "2026-12-01",
    sitemapPriority: 0.9,
    changeFreq: "monthly",
    tier1Keywords: [
      "auction shipping platform France",
      "LLM document extraction logistics",
      "transport marketplace carrier offers France",
    ],
    interlinkTo: [
      "/guides/custom-delivery-transport-software",
      ANCHOR_PATH,
      "/intelligence/ai-bottlenecks-mid-market-logistics",
      "/guides/custom-operations-system-cost",
      "/systems/custom-client-portal",
    ],
  },
  {
    slug: "the-lead-agent",
    section: "showcases",
    status: "published",
    seoTitle: "Real estate lead automation: The Lead Agent case study · PRIONATION",
    metaDescription:
      "A platform that automates lead generation and appointment setting for Australian estate agents, and how to tell if your pipeline has the same bottleneck.",
    ogTitle: "Real estate lead automation: The Lead Agent case study · PRIONATION",
    audience: "mixed",
    schema: "CaseStudy",
    publishedAt: "2026-05-31",
    updatedAt: "2026-06-15",
    sitemapPriority: 0.9,
    changeFreq: "monthly",
    tier1Keywords: [
      "real estate AI lead generation ROI",
      "AI lead qualification mid-market",
      "real estate lead gen AI Australia",
    ],
    interlinkTo: [
      ANCHOR_PATH,
      "/intelligence/ai-lead-generation-mid-market",
      "/systems/custom-crm",
    ],
  },
  {
    slug: "serrurier-paris-express",
    section: "showcases",
    status: "published",
    seoTitle: "Locksmith website in Paris: public prices, no fake reviews · PRIONATION",
    metaDescription:
      "A bilingual, price-first site for an independent Paris locksmith: a public price grid, 68 pages per language for real searches and a hardened quote form.",
    ogTitle: "Locksmith website in Paris: public prices, no fake reviews · PRIONATION",
    audience: "ceo",
    schema: "CaseStudy",
    publishedAt: "2026-10-16",
    updatedAt: "2026-10-16",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: [
      "local service business website",
      "transparent pricing lead generation",
      "local SEO site structure",
    ],
    interlinkTo: [ANCHOR_PATH, "/showcases/glvitr-clean"],
  },
  {
    slug: "glvitr-clean",
    section: "showcases",
    status: "published",
    seoTitle: "Cleaning company website: 224 local pages, real jobs shown · PRIONATION",
    metaDescription:
      "GLVitr'Clean's bilingual site in Essonne: 224 pages for local searches, real before-and-after jobs, a quote form and tax-credit claims checked for compliance.",
    ogTitle: "Cleaning company website: 224 local pages, real jobs shown · PRIONATION",
    audience: "ceo",
    schema: "CaseStudy",
    publishedAt: "2026-10-16",
    updatedAt: "2026-10-16",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: [
      "local SEO service and town pages",
      "static site quote form edge function",
      "tax credit claim compliance website",
    ],
    interlinkTo: [ANCHOR_PATH, "/showcases/serrurier-paris-express"],
  },
  // PRIONATION's own product (homepage Lab dock), not a client case study.
  {
    slug: "clipbored",
    section: "showcases",
    status: "published",
    seoTitle: "Clipbored: free clipboard history and to-do app, no account · PRIONATION",
    metaDescription:
      "Our own free app: clipboard history and a to-do list in one place. It works offline, needs no account and speaks 5 languages. Try it right on this page.",
    ogTitle: "Clipbored: free clipboard history and to-do app, no account · PRIONATION",
    audience: "mixed",
    schema: "Article",
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02",
    sitemapPriority: 0.8,
    changeFreq: "monthly",
    tier1Keywords: [
      "clipboard manager with to-do list",
      "offline-first installable web app",
      "local-first PWA with cloud sync",
    ],
    interlinkTo: [ANCHOR_PATH, "/showcases/epidom"],
  },

  // ── FRAMEWORKS ────────────────────────────────────────────────────────────
  {
    slug: "invoice-generator",
    section: "frameworks",
    status: "published",
    seoTitle: "Free invoice generator: PDF, no sign-up, no watermark \u00b7 PRIONATION",
    metaDescription:
      "Free invoice and quote generator: fill in your details, lines and tax, then print or save as PDF. No account, no watermark, and nothing leaves your browser.",
    ogTitle: "Free invoice generator: PDF, no sign-up, no watermark \u00b7 PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2027-01-02",
    updatedAt: "2027-01-02",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["free invoice generator", "générateur de facture gratuit", "buat invoice online"],
    interlinkTo: ["/templates/invoice-template", "/templates/invoice-tracker-template", "/guides/e-invoicing-2027", "/templates/quote-template"],
  },
  {
    slug: "safety-stock-calculator",
    section: "frameworks",
    status: "published",
    seoTitle: "Safety stock and reorder point calculator, free \u00b7 PRIONATION",
    metaDescription:
      "Free safety stock calculator: type daily sales, your best day and delivery times to get the safety stock, the reorder point and the day to place the order.",
    ogTitle: "Safety stock and reorder point calculator, free \u00b7 PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2027-01-02",
    updatedAt: "2027-01-02",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["safety stock calculator", "calcul stock de sécurité", "reorder point calculator"],
    interlinkTo: ["/templates/stock-inventory-template", "/systems/custom-inventory-system", "/templates/purchase-order-template", "/frameworks/sku-generator"],
  },
  {
    slug: "sku-generator",
    section: "frameworks",
    status: "published",
    seoTitle: "SKU generator: free codes for products and variants \u00b7 PRIONATION",
    metaDescription:
      "Free SKU generator: type your products, colours and sizes and get a short, unique code for each one, ready to copy into Excel. No account, nothing saved.",
    ogTitle: "SKU generator: free codes for products and variants \u00b7 PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2027-01-02",
    updatedAt: "2027-01-02",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["sku generator", "générateur de sku", "generator sku online"],
    interlinkTo: ["/templates/stock-inventory-template", "/systems/custom-inventory-system", "/frameworks/safety-stock-calculator", "/templates/bill-of-materials-template"],
  },
  {
    slug: "selling-price-calculator",
    section: "frameworks",
    status: "published",
    seoTitle: "Selling price calculator: full cost, margin and price · PRIONATION",
    metaDescription:
      "Free online selling price calculator. Type materials, minutes of work and overheads: see what each product really costs, what to charge and which ones lose money.",
    ogTitle: "Selling price calculator: full cost, margin and price · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2027-01-02",
    updatedAt: "2027-01-02",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["selling price calculator", "calcul prix de vente en ligne", "kalkulator harga jual"],
    interlinkTo: [
      "/templates/price-calculator-template",
      "/templates/bill-of-materials-template",
      "/templates/break-even-template",
      "/systems/custom-inventory-system",
    ],
  },
  {
    slug: "manual-work-cost-calculator",
    section: "frameworks",
    status: "published",
    seoTitle: "Manual work cost calculator: hours and money per year · PRIONATION",
    metaDescription:
      "Free calculator: add up the weekly tasks your team does by hand, see the hours and cost per year, and how long a system would take to pay for itself.",
    ogTitle: "Manual work cost calculator: hours and money per year · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2027-01-02",
    updatedAt: "2027-01-02",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["cost of manual work calculator", "coût des tâches manuelles", "biaya kerja manual"],
    interlinkTo: [
      "/guides/custom-operations-system-cost",
      "/templates/timesheet-template",
      "/guides/turn-excel-spreadsheet-into-web-app",
      "/guides/custom-software-for-small-business",
    ],
  },
  {
    slug: "software-comparison-tool",
    section: "frameworks",
    status: "published",
    seoTitle: "Compare 3 software products online: free scoring tool · PRIONATION",
    metaDescription:
      "Free software comparison tool: score three products on what your business needs, mark the must-haves, and see which one wins and which ones are ruled out.",
    ogTitle: "Compare 3 software products online: free scoring tool · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2027-01-02",
    updatedAt: "2027-01-02",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["software comparison tool", "comparateur de logiciels", "perbandingan software bisnis"],
    interlinkTo: [
      "/templates/vendor-comparison-template",
      "/guides/choose-custom-software-development-company",
      "/guides/erp-cost-for-small-business",
      "/systems/custom-crm",
    ],
  },
  {
    slug: "ai-build-vs-buy-calculator",
    section: "frameworks",
    status: "published",
    seoTitle: "Build or buy AI software? Free 6-question calculator · PRIONATION",
    metaDescription:
      "Six inputs (cost, volume, how specific the job is, data sensitivity, current tools, time horizon) tell you whether to build custom AI, buy SaaS or mix both.",
    ogTitle: "Build or buy AI software? Free 6-question calculator · PRIONATION",
    audience: "ceo",
    schema: "HowTo",
    publishedAt: "2026-05-31",
    updatedAt: "2026-06-15",
    sitemapPriority: 0.8,
    changeFreq: "monthly",
    tier1Keywords: [
      "AI build vs buy decision framework",
      "should we build or buy AI software",
      "custom AI vs SaaS AI mid-market",
    ],
    interlinkTo: [
      ANCHOR_PATH,
      "/frameworks/pod-vs-hire-cost-model",
      "/guides/custom-operations-system-cost",
    ],
  },
  {
    slug: "pod-vs-hire-cost-model",
    section: "frameworks",
    status: "published",
    seoTitle: "Hire an AI engineer or an outside team? The real cost · PRIONATION",
    metaDescription:
      "Salary, benefits, recruitment, ramp-up and the risk of a bad hire: the full cost of an in-house AI engineer next to a fixed-price outside team, with a calculator.",
    ogTitle: "Hire an AI engineer or an outside team? The real cost · PRIONATION",
    audience: "ceo",
    schema: "HowTo",
    publishedAt: "2026-05-31",
    updatedAt: "2026-06-15",
    sitemapPriority: 0.8,
    changeFreq: "monthly",
    tier1Keywords: [
      "AI consultant vs in-house hire cost",
      "AI engineer salary vs agency comparison",
      "cost of building AI team mid-market",
    ],
    interlinkTo: [
      ANCHOR_PATH,
      "/guides/custom-operations-system-cost",
    ],
  },
  {
    slug: "8-week-build-readiness-checklist",
    section: "frameworks",
    status: "published",
    seoTitle: "Ready for a fixed-price build? A 5-area readiness check · PRIONATION",
    metaDescription:
      "Score yourself on data, people, success criteria, system access and commitment. Weak on two or more? Start with a €300 Blueprint Sprint before you build.",
    ogTitle: "Ready for a fixed-price build? A 5-area readiness check · PRIONATION",
    audience: "coo",
    schema: "HowTo",
    publishedAt: "2026-05-31",
    updatedAt: "2026-06-15",
    sitemapPriority: 0.8,
    changeFreq: "monthly",
    tier1Keywords: [
      "AI project readiness checklist",
      "how to prepare for AI consulting engagement",
      "AI build engagement requirements",
    ],
    interlinkTo: [
      ANCHOR_PATH,
      "/frameworks/ai-build-vs-buy-calculator",
      "/guides/scope-system-to-replace-spreadsheets",
    ],
  },

  // ── GUIDES ────────────────────────────────────────────────────────────────
  // Rewritten on 2026-12-02 for the buyer the homepage sells to: the owner of a
  // 20 to 200 person business that runs on spreadsheets. The three earlier
  // guides (AI consulting cost, scoping an AI build, fixed-price vs hourly AI
  // consulting) redirect here; see next.config.ts.
  {
    slug: "custom-operations-system-cost",
    section: "guides",
    status: "published",
    seoTitle: "How much does custom software cost? The 3 bills to expect · PRIONATION",
    metaDescription:
      "What you pay for in custom business software, what pushes the price up, what you pay after launch, and how to get a fixed price first. Start with a €300 sprint.",
    ogTitle: "How much does custom software cost? The 3 bills to expect · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-02",
    updatedAt: "2027-01-02",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: [
      "custom operations system cost",
      "cost to replace spreadsheets with software",
      "custom business software price small business",
    ],
    interlinkTo: [
      "/guides/erp-cost-for-small-business",
      "/guides/custom-software-development-steps",
      "/guides/turn-excel-spreadsheet-into-web-app",
      "/guides/fixed-price-vs-hourly-custom-software",
      "/guides/scope-system-to-replace-spreadsheets",
      "/showcases/expeditop",
    ],
  },
  {
    slug: "scope-system-to-replace-spreadsheets",
    section: "guides",
    status: "published",
    seoTitle: "Software project brief template: write it here, download it in Word · PRIONATION",
    metaDescription:
      "A free one-page brief for a software project. Answer six short questions, download the Word file and send the same page to every developer. With a clear example.",
    ogTitle: "Software project brief template: write it here, download it in Word · PRIONATION",
    audience: "owner",
    schema: "HowTo",
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-30",
    sitemapPriority: 0.8,
    changeFreq: "monthly",
    tier1Keywords: [
      "replace spreadsheets with custom software",
      "how to write a software brief",
      "custom software requirements small business",
    ],
    interlinkTo: [
      "/guides/turn-excel-spreadsheet-into-web-app",
      "/guides/custom-operations-system-cost",
      "/frameworks/8-week-build-readiness-checklist",
      "/showcases/epidom",
      "/systems/custom-crm",
      "/systems/custom-inventory-system",
    ],
  },
  {
    slug: "fixed-price-vs-hourly-custom-software",
    section: "guides",
    status: "published",
    seoTitle: "Fixed price or hourly for custom software: who pays for delays? · PRIONATION",
    metaDescription:
      "Who carries the risk when a project runs long, when hourly is fair, what makes a fixed price trustworthy and how changes should be handled. Start with a €300 sprint.",
    ogTitle: "Fixed price or hourly for custom software: who pays for delays? · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-14",
    sitemapPriority: 0.8,
    changeFreq: "monthly",
    tier1Keywords: [
      "fixed price vs hourly software development",
      "fixed price custom software",
      "time and materials vs fixed price",
    ],
    interlinkTo: [
      "/guides/custom-operations-system-cost",
      "/guides/scope-system-to-replace-spreadsheets",
    ],
  },
  // Added 2026-12-02: the comparison owners make before they call anyone.
  {
    slug: "custom-system-vs-no-code-vs-off-the-shelf",
    section: "guides",
    status: "published",
    seoTitle: "Custom system, no-code or off-the-shelf? How to choose · PRIONATION",
    metaDescription:
      "When a spreadsheet or no-code tool is still right, the signs you have outgrown it, when a ready-made app fits and when your own system is worth it.",
    ogTitle: "Custom system, no-code or off-the-shelf? How to choose · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: [
      "custom software vs no-code vs off-the-shelf",
      "outgrown Airtable or Excel",
      "when to build custom business software",
    ],
    interlinkTo: [
      "/guides/turn-excel-spreadsheet-into-web-app",
      "/guides/erp-or-custom-software-for-small-business",
      "/guides/custom-operations-system-cost",
      "/guides/scope-system-to-replace-spreadsheets",
      "/showcases/expeditop",
      "/systems/custom-crm",
      "/systems/custom-client-portal",
    ],
  },

  {
    slug: "move-off-airtable-to-your-own-system",
    section: "guides",
    status: "published",
    seoTitle: "Outgrown Airtable? The signs, the alternatives and how to move · PRIONATION",
    metaDescription:
      "The signs you have outgrown Airtable, the alternatives besides building, and how to move one job at a time without stopping the business. Start with a €300 sprint.",
    ogTitle: "Outgrown Airtable? The signs, the alternatives and how to move · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-03",
    updatedAt: "2026-12-14",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: [
      "Airtable alternative for growing business",
      "migrate from Airtable to custom system",
      "outgrown Airtable",
    ],
    interlinkTo: [
      "/guides/custom-system-vs-no-code-vs-off-the-shelf",
      "/guides/scope-system-to-replace-spreadsheets",
      "/showcases/expeditop",
      "/guides/custom-delivery-transport-software",
      "/systems/custom-client-portal",
    ],
  },
  {
    slug: "custom-software-for-small-business",
    section: "guides",
    status: "published",
    seoTitle: "Custom software for a small business: when it pays off · PRIONATION",
    metaDescription:
      "When custom software is worth it for a business of 20 to 200 people, when it is not, what you should receive and what to ask any developer. Start with a €300 sprint.",
    ogTitle: "Custom software for a small business: when it pays off · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-03",
    updatedAt: "2026-12-26",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: [
      "custom software for small business",
      "logiciel sur mesure PME",
      "jasa pembuatan software custom",
    ],
    interlinkTo: [
      "/guides/custom-business-management-software",
      "/guides/custom-software-development-steps",
      "/guides/turn-excel-spreadsheet-into-web-app",
      "/guides/custom-operations-system-cost",
      "/guides/custom-system-vs-no-code-vs-off-the-shelf",
      "/showcases/epidom",
      "/guides/cafe-bakery-restaurant-software",
      "/guides/custom-delivery-transport-software",
      "/systems/custom-crm",
      "/guides/business-software-trends-2027",
    ],
  },

  {
    slug: "turn-excel-spreadsheet-into-web-app",
    section: "guides",
    status: "published",
    seoTitle: "Excel to web app: 3 ways, plus a free 1-minute check · PRIONATION",
    metaDescription:
      "Answer 8 questions to see if your spreadsheet should stay a sheet, move to a converter or become an app. Then the signs, three ways to do it and what to move first.",
    ogTitle: "Excel to web app: 3 ways, plus a free 1-minute check · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-03",
    updatedAt: "2026-12-14",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: [
      "excel to web app",
      "transformer excel en application web",
      "ubah excel menjadi aplikasi",
    ],
    interlinkTo: [
      "/guides/replace-excel-with-web-app",
      "/guides/custom-system-vs-no-code-vs-off-the-shelf",
      "/guides/move-off-airtable-to-your-own-system",
      "/guides/scope-system-to-replace-spreadsheets",
      "/systems/custom-inventory-system",
    ],
  },
  {
    slug: "mvp-first-version-of-your-system",
    section: "guides",
    status: "published",
    seoTitle: "What is an MVP? What goes in version one, and what stays out · PRIONATION",
    metaDescription:
      "An MVP in plain words: how it differs from a prototype, what belongs in the first version of your system, what does not, and how to know it worked.",
    ogTitle: "What is an MVP? What goes in version one, and what stays out · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-03",
    updatedAt: "2026-12-14",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: [
      "what is an MVP",
      "qu'est-ce qu'un MVP",
      "apa itu MVP",
    ],
    interlinkTo: [
      "/guides/turn-excel-spreadsheet-into-web-app",
      "/guides/custom-operations-system-cost",
      "/guides/scope-system-to-replace-spreadsheets",
      "/showcases/epidom",
    ],
  },
  {
    slug: "erp-or-custom-software-for-small-business",
    section: "guides",
    status: "published",
    seoTitle: "ERP for a small business: do you need one, and which kind? · PRIONATION",
    metaDescription:
      "What an ERP is, the signs a business of 20 to 200 people needs one, the signs it will not fit, and the questions to ask before you buy.",
    ogTitle: "ERP for a small business: do you need one, and which kind? · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-03",
    updatedAt: "2026-12-26",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: [
      "ERP for small business",
      "ERP pour PME",
      "ERP untuk UMKM",
    ],
    interlinkTo: [
      "/guides/erp-cost-for-small-business",
      "/guides/custom-erp-for-small-business",
      "/guides/turn-excel-spreadsheet-into-web-app",
      "/guides/custom-software-for-small-business",
      "/guides/custom-system-vs-no-code-vs-off-the-shelf",
      "/showcases/epidom",
      "/guides/e-invoicing-2027",
    ],
  },

  // Added 2026-12-14 from the Dec 2026 Search Console review.
  {
    slug: "custom-software-development-steps",
    section: "guides",
    status: "published",
    seoTitle: "Custom software development: the 6 steps, from the owner's side · PRIONATION",
    metaDescription:
      "What you do, what you receive and what to check at each of the six steps of a custom software project, so you never pay for the next step blind.",
    ogTitle: "Custom software development: the 6 steps, from the owner's side · PRIONATION",
    audience: "owner",
    schema: "HowTo",
    publishedAt: "2026-12-14",
    updatedAt: "2026-12-14",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["custom software development process", "création logiciel sur mesure", "tahapan pembuatan software custom"],
    interlinkTo: ["/guides/scope-system-to-replace-spreadsheets", "/guides/custom-operations-system-cost", "/guides/custom-software-for-small-business", "/showcases/epidom"],
  },
  {
    slug: "custom-erp-for-small-business",
    section: "guides",
    status: "published",
    seoTitle: "Custom ERP for a small business: when building is worth it · PRIONATION",
    metaDescription:
      "Configure, extend or build: what a custom ERP can mean, when each route is worth it at 20 to 200 people, and why you should rarely rebuild accounting.",
    ogTitle: "Custom ERP for a small business: when building is worth it · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-14",
    updatedAt: "2026-12-14",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["custom ERP for small business", "ERP sur mesure PME", "ERP custom perusahaan"],
    interlinkTo: [
      "/guides/erp-cost-for-small-business",
      "/guides/erp-or-custom-software-for-small-business",
      "/guides/custom-operations-system-cost",
      "/showcases/epidom",
      "/guides/custom-business-management-software",
    ],
  },
  {
    slug: "replace-excel-with-web-app",
    section: "guides",
    status: "published",
    seoTitle: "Replace Excel in 2027: 6 options, from Airtable to custom software · PRIONATION",
    metaDescription:
      "Six ways to replace a spreadsheet in 2027, from a shared sheet and Airtable to custom software: what each fits, where each stops and how to choose in ten minutes.",
    ogTitle: "Replace Excel in 2027: 6 options, from Airtable to custom software · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-14",
    updatedAt: "2026-12-31",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["replace Excel with custom software", "Excel alternatives for business", "remplacer Excel logiciel sur mesure"],
    interlinkTo: ["/guides/turn-excel-spreadsheet-into-web-app", "/guides/move-off-airtable-to-your-own-system", "/guides/custom-system-vs-no-code-vs-off-the-shelf"],
  },

  {
    slug: "erp-cost-for-small-business",
    section: "guides",
    status: "published",
    seoTitle: "ERP pricing: published plans and the 6 real costs of an ERP · PRIONATION",
    metaDescription:
      "Published ERP prices and the six items on the real bill, from subscription to changes, with a calculator to compare two quotes over three years.",
    ogTitle: "ERP pricing: published plans and the 6 real costs of an ERP · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-14",
    updatedAt: "2027-01-02",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["ERP cost for small business", "coût ERP PME", "biaya ERP perusahaan"],
    interlinkTo: ["/guides/custom-erp-for-small-business", "/guides/erp-or-custom-software-for-small-business", "/guides/custom-operations-system-cost"],
  },
  {
    slug: "custom-business-management-software",
    section: "guides",
    status: "published",
    seoTitle: "Custom management software: what to build, what to buy · PRIONATION",
    metaDescription:
      "Job by job: which parts of running a business of 20 to 200 people to buy as standard software, which to build, and how the two work together.",
    ogTitle: "Custom management software: what to build, what to buy · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-14",
    updatedAt: "2026-12-26",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["custom business management software", "logiciel de gestion sur mesure", "aplikasi manajemen bisnis custom"],
    interlinkTo: [
      "/guides/custom-erp-for-small-business",
      "/guides/custom-software-development-steps",
      "/showcases/epidom",
      "/guides/cafe-bakery-restaurant-software",
      "/guides/custom-delivery-transport-software",
      "/systems/custom-inventory-system",
      "/guides/e-invoicing-2027",
    ],
  },
  {
    slug: "custom-delivery-transport-software",
    section: "guides",
    status: "published",
    seoTitle: "Custom delivery and transport software: what it should handle · PRIONATION",
    metaDescription:
      "Quotes, payment, drivers and tracking in one system: when a delivery business outgrows spreadsheets, and what we learned building one for a logistics group.",
    ogTitle: "Custom delivery and transport software: what it should handle · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-14",
    updatedAt: "2026-12-26",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["custom delivery software", "logiciel de livraison sur mesure", "software pengiriman custom"],
    interlinkTo: ["/showcases/expeditop", "/guides/move-off-airtable-to-your-own-system", "/guides/custom-software-development-steps",
      "/systems/custom-scheduling-system",
    ],
  },
  {
    slug: "cafe-bakery-restaurant-software",
    section: "guides",
    status: "published",
    seoTitle: "Café and restaurant software: till, stock and true recipe costs · PRIONATION",
    metaDescription:
      "Orders, till, stock by recipe, staff and the real margin on each item: what a café, bakery or restaurant needs from its software, and when one system beats several.",
    ogTitle: "Café and restaurant software: till, stock and true recipe costs · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-14",
    updatedAt: "2026-12-26",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["café restaurant POS stock software", "logiciel caisse stock restaurant", "aplikasi kasir stok HPP kafe"],
    interlinkTo: [
      "/showcases/epidom",
      "/guides/bakery-management-software",
      "/guides/custom-business-management-software",
      "/guides/turn-excel-spreadsheet-into-web-app",
    ],
  },
  {
    slug: "build-business-software-with-ai",
    section: "guides",
    status: "published",
    seoTitle: "Can AI build your business software in 2027? \u00b7 PRIONATION",
    metaDescription:
      "What ChatGPT and AI app builders like Lovable or Replit can build for a business, what they cost, five checks before real data goes in, and when to hire someone.",
    ogTitle: "Can AI build your business software in 2027? \u00b7 PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-30",
    updatedAt: "2026-12-30",
    sitemapPriority: 0.9,
    changeFreq: "monthly",
    tier1Keywords: ["can chatgpt build software", "créer un logiciel avec ia", "membuat aplikasi dengan ai"],
    interlinkTo: [
      "/guides/choose-custom-software-development-company",
      "/guides/custom-system-vs-no-code-vs-off-the-shelf",
      "/guides/business-software-trends-2027",
      "/guides/mvp-first-version-of-your-system",
    ],
  },
  {
    slug: "choose-custom-software-development-company",
    section: "guides",
    status: "published",
    seoTitle: "How to choose a custom software development company \u00b7 PRIONATION",
    metaDescription:
      "Ten questions to ask a custom software development company before you sign: code ownership, accounts, fixed price, who does the work, and the answers to refuse.",
    ogTitle: "How to choose a custom software development company \u00b7 PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-30",
    updatedAt: "2027-01-02",
    sitemapPriority: 0.9,
    changeFreq: "monthly",
    tier1Keywords: ["custom software development company", "agence développement logiciel sur mesure", "cara memilih software house"],
    interlinkTo: [
      "/guides/custom-operations-system-cost",
      "/guides/scope-system-to-replace-spreadsheets",
      "/guides/fixed-price-vs-hourly-custom-software",
      "/guides/custom-software-development-steps",
    ],
  },
  {
    slug: "bakery-management-software",
    section: "guides",
    status: "published",
    seoTitle: "Bakery management software: production, margin and stock · PRIONATION",
    metaDescription:
      "Batches, unsold items, product costs, ingredient stock and the till: what a bakery needs from its management software, and when part of it should be built for you.",
    ogTitle: "Bakery management software: production, margin and stock · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-26",
    updatedAt: "2027-01-02",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["bakery management software", "logiciel gestion boulangerie", "aplikasi toko roti"],
    interlinkTo: [
      "/guides/cafe-bakery-restaurant-software",
      "/showcases/epidom",
      "/guides/custom-business-management-software",
      "/systems/custom-inventory-system",
    ],
  },

  // Added 2026-12-30: 2027 deadlines (sourced) and predictions (labelled).
  {
    slug: "business-software-trends-2027",
    section: "guides",
    status: "published",
    seoTitle: "Small business software trends 2027: 7 predictions · PRIONATION",
    metaDescription:
      "Seven dates already fixed for 2027 and seven predictions for owners of 20 to 200 people: what to buy, build or leave alone, and what would prove us wrong.",
    ogTitle: "Small business software trends 2027: 7 predictions · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-30",
    updatedAt: "2026-12-31",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["small business software trends 2027", "tendances logiciel PME 2027", "tren software bisnis 2027"],
    interlinkTo: [
      "/guides/e-invoicing-2027",
      "/systems/custom-crm",
      "/guides/custom-software-for-small-business",
      "/guides/scope-system-to-replace-spreadsheets",
    ],
  },
  {
    slug: "e-invoicing-2027",
    section: "guides",
    status: "published",
    seoTitle: "E-invoicing 2027 in France and Germany: what to prepare · PRIONATION",
    metaDescription:
      "France makes e-invoices compulsory for small companies on 1 September 2027, Germany for larger ones on 1 January. Who is concerned, and what your software must do.",
    ogTitle: "E-invoicing 2027 in France and Germany: what to prepare · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-30",
    updatedAt: "2026-12-31",
    sitemapPriority: 0.9,
    changeFreq: "monthly",
    tier1Keywords: ["e-invoicing 2027", "facturation électronique 2027", "faktur elektronik 2027"],
    interlinkTo: [
      "/guides/business-software-trends-2027",
      "/guides/custom-business-management-software",
      "/guides/erp-or-custom-software-for-small-business",
      "/guides/scope-system-to-replace-spreadsheets",
    ],
  },

  // ── INTELLIGENCE ──────────────────────────────────────────────────────────
  {
    slug: "ai-bottlenecks-mid-market-logistics",
    section: "intelligence",
    status: "published",
    seoTitle: "AI in logistics: 3 bottlenecks it fixes, and what it can't · PRIONATION",
    metaDescription:
      "Scattered visibility, manual coordination and stale data: where AI earns its place in a logistics business, what it cannot fix and where automation should stop.",
    ogTitle: "AI in logistics: 3 bottlenecks it fixes, and what it can't · PRIONATION",
    audience: "coo",
    schema: "Article",
    publishedAt: "2026-05-31",
    updatedAt: "2026-06-15",
    sitemapPriority: 0.75,
    changeFreq: "monthly",
    tier1Keywords: [
      "AI logistics operations bottleneck",
      "logistics workflow AI automation mid-market",
      "logistics AI use cases real ROI",
    ],
    interlinkTo: [
      ANCHOR_PATH,
      "/showcases/epidom",
      "/showcases/expeditop",
    ],
  },
  {
    slug: "ai-lead-generation-mid-market",
    section: "intelligence",
    status: "published",
    seoTitle: "AI for lead generation: what works, and what it can't fix · PRIONATION",
    metaDescription:
      "AI's real gain sits between the lead and the booked call: qualification and coordination, not more leads. What works, what does not and what to measure first.",
    ogTitle: "AI for lead generation: what works, and what it can't fix · PRIONATION",
    audience: "coo",
    schema: "Article",
    publishedAt: "2026-05-31",
    updatedAt: "2026-06-15",
    sitemapPriority: 0.75,
    changeFreq: "monthly",
    tier1Keywords: [
      "AI lead generation real results mid-market",
      "AI lead qualification ROI",
      "AI for sales mid-market what works",
    ],
    interlinkTo: [
      ANCHOR_PATH,
      "/showcases/the-lead-agent",
    ],
  },

  // ── SYSTEMS ───────────────────────────────────────────────────────────────
  // The systems owners ask for by name (2026-12-30): what each costs, when to buy
  // instead, and one we built. Image and proof per page: lib/content/systems.ts.
  {
    slug: "custom-crm",
    section: "systems",
    status: "published",
    seoTitle: "Custom CRM for small business: cost in 2027, build or buy · PRIONATION",
    metaDescription:
      "What a custom CRM costs in 2027, what Salesforce and HubSpot charge, and a calculator that compares three years of each. Plus when you should not build one.",
    ogTitle: "Custom CRM for small business: cost in 2027, build or buy · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-30",
    updatedAt: "2026-12-30",
    sitemapPriority: 0.9,
    changeFreq: "monthly",
    tier1Keywords: ["custom CRM for small business", "CRM sur mesure", "jasa pembuatan CRM"],
    interlinkTo: [
      "/guides/scope-system-to-replace-spreadsheets",
      "/showcases/the-lead-agent",
      "/systems/custom-client-portal",
      "/guides/custom-system-vs-no-code-vs-off-the-shelf",
    ],
  },
  {
    slug: "custom-inventory-system",
    section: "systems",
    status: "published",
    seoTitle: "Custom inventory management software: prices, apps or build · PRIONATION",
    metaDescription:
      "What Zoho Inventory and inFlow charge, what a custom inventory system costs, and how to know which one fits. Includes a free Excel file to start with.",
    ogTitle: "Custom inventory management software: prices, apps or build · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-30",
    updatedAt: "2026-12-30",
    sitemapPriority: 0.9,
    changeFreq: "monthly",
    tier1Keywords: ["custom inventory management software", "logiciel gestion de stock sur mesure", "aplikasi stok barang custom"],
    interlinkTo: [
      "/showcases/epidom",
      "/guides/turn-excel-spreadsheet-into-web-app",
      "/guides/bakery-management-software",
      "/guides/scope-system-to-replace-spreadsheets",
    ],
  },
  {
    slug: "custom-scheduling-system",
    section: "systems",
    status: "published",
    seoTitle: "Custom scheduling and booking software: when to build it · PRIONATION",
    metaDescription:
      "Booking apps start near €12 a month, so why build? What Calendly, Deputy and SimplyBook charge, and the rules that make a custom scheduling system worth it.",
    ogTitle: "Custom scheduling and booking software: when to build it · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-30",
    updatedAt: "2026-12-30",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["custom scheduling software", "logiciel planning sur mesure", "aplikasi booking custom"],
    interlinkTo: [
      "/guides/custom-delivery-transport-software",
      "/showcases/epidom",
      "/systems/custom-client-portal",
      "/guides/scope-system-to-replace-spreadsheets",
    ],
  },
  {
    slug: "custom-client-portal",
    section: "systems",
    status: "published",
    seoTitle: "Custom client portal: cost, features and cheaper options · PRIONATION",
    metaDescription:
      "What a client portal should do, what SuiteDash, Softr and Assembly charge, what a custom one costs, and a real portal we built for a transport marketplace.",
    ogTitle: "Custom client portal: cost, features and cheaper options · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-30",
    updatedAt: "2026-12-30",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["custom client portal", "espace client sur mesure", "portal pelanggan custom"],
    interlinkTo: [
      "/showcases/expeditop",
      "/systems/custom-crm",
      "/guides/custom-delivery-transport-software",
      "/guides/scope-system-to-replace-spreadsheets",
    ],
  },
  // Free workbooks (2026-12-30), built by scripts/make-templates.py. Each leads
  // to the system that replaces it.
  {
    slug: "stock-inventory-template",
    section: "templates",
    status: "published",
    seoTitle: "Free Excel inventory template: stock in, out and reorder alerts · PRIONATION",
    metaDescription:
      "Download a free Excel inventory template with formulas. Record stock in and out, see the quantity left for each item, and what to reorder. No email needed.",
    ogTitle: "Free Excel inventory template: stock in, out and reorder alerts · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-30",
    updatedAt: "2027-01-02",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["inventory template excel free", "tableau de gestion de stock excel gratuit", "template stok barang excel"],
    interlinkTo: [
      "/systems/custom-inventory-system",
      "/templates/order-tracker-template",
      "/guides/turn-excel-spreadsheet-into-web-app",
      "/guides/bakery-management-software",
    ],
  },
  {
    slug: "customer-list-template",
    section: "templates",
    status: "published",
    seoTitle: "Free Excel CRM template: customer list and follow-up dates · PRIONATION",
    metaDescription:
      "A free Excel CRM template for a small team: customer list, status, next step with its date, and a log of every call and email. Download it without giving an email.",
    ogTitle: "Free Excel CRM template: customer list and follow-up dates · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-30",
    updatedAt: "2026-12-30",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["excel crm template free", "fichier client excel gratuit", "template excel data pelanggan"],
    interlinkTo: [
      "/systems/custom-crm",
      "/templates/invoice-tracker-template",
      "/guides/replace-excel-with-web-app",
      "/guides/custom-system-vs-no-code-vs-off-the-shelf",
    ],
  },
  {
    slug: "invoice-tracker-template",
    section: "templates",
    status: "published",
    seoTitle: "Free Excel invoice tracker: payments, due dates, days late · PRIONATION",
    metaDescription:
      "Free Excel invoice tracker with formulas: due dates, part payments, balance still due and days late, plus a summary of who owes you what. No email needed.",
    ogTitle: "Free Excel invoice tracker: payments, due dates, days late · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-30",
    updatedAt: "2026-12-30",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["invoice tracker excel template", "tableau suivi facture client excel gratuit", "catatan piutang excel"],
    interlinkTo: [
      "/systems/custom-client-portal",
      "/guides/e-invoicing-2027",
      "/templates/cash-book-template",
      "/templates/customer-list-template",
    ],
  },
  {
    slug: "order-tracker-template",
    section: "templates",
    status: "published",
    seoTitle: "Free Excel order tracker: status, promised date, late alerts · PRIONATION",
    metaDescription:
      "Track customer orders in a free Excel template: status, total, promised date, days left and an alert when an order runs late. Monthly summary included.",
    ogTitle: "Free Excel order tracker: status, promised date, late alerts · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-30",
    updatedAt: "2027-01-02",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["order tracking spreadsheet template", "tableau suivi commande client excel gratuit", "template orderan excel"],
    interlinkTo: [
      "/systems/custom-client-portal",
      "/templates/stock-inventory-template",
      "/templates/invoice-tracker-template",
      "/guides/turn-excel-spreadsheet-into-web-app",
    ],
  },
  {
    slug: "staff-roster-template",
    section: "templates",
    status: "published",
    seoTitle: "Free staff roster template in Excel: 4 weeks, hours counted · PRIONATION",
    metaDescription:
      "Free Excel staff roster template for 30 people and 4 weeks. Type start and finish times: hours, breaks, contract difference and cost are calculated for you.",
    ogTitle: "Free staff roster template in Excel: 4 weeks, hours counted · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-30",
    updatedAt: "2027-01-02",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["staff roster template excel free", "planning équipe excel gratuit", "jadwal shift karyawan excel"],
    interlinkTo: [
      "/systems/custom-scheduling-system",
      "/templates/cash-book-template",
      "/guides/cafe-bakery-restaurant-software",
      "/guides/replace-excel-with-web-app",
    ],
  },
  {
    slug: "cash-book-template",
    section: "templates",
    status: "published",
    seoTitle: "Free Excel cash book template: money in, money out, balance · PRIONATION",
    metaDescription:
      "Free Excel cash book template with formulas: running balance, totals by month and by category. For income and expenses in a small business. No email needed.",
    ogTitle: "Free Excel cash book template: money in, money out, balance · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-30",
    updatedAt: "2027-01-02",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["cash book template excel", "livre de caisse excel gratuit", "buku kas excel"],
    interlinkTo: [
      "/guides/cafe-bakery-restaurant-software",
      "/templates/invoice-tracker-template",
      "/templates/stock-inventory-template",
      "/systems/custom-inventory-system",
    ],
  },
  {
    slug: "purchase-order-template",
    section: "templates",
    status: "published",
    seoTitle: "Free Excel purchase order template with order tracking · PRIONATION",
    metaDescription:
      "Free Excel purchase order template: a page to print or save as PDF, a list of suppliers, and a register that shows late and part-received orders. No email.",
    ogTitle: "Free Excel purchase order template with order tracking · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-30",
    updatedAt: "2027-01-02",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["purchase order template excel", "bon de commande excel gratuit", "template purchase order excel"],
    interlinkTo: [
      "/templates/stock-inventory-template",
      "/templates/quote-template",
      "/systems/custom-inventory-system",
      "/guides/replace-excel-with-web-app",
    ],
  },
  {
    slug: "quote-template",
    section: "templates",
    status: "published",
    seoTitle: "Free Excel quote template with follow-up reminders · PRIONATION",
    metaDescription:
      "Free Excel quote template: a quote to print or save as PDF, tax and total worked out, plus a list that tells you which customers to follow up. No email.",
    ogTitle: "Free Excel quote template with follow-up reminders · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-30",
    updatedAt: "2027-01-02",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["quote template excel", "modèle devis excel gratuit", "template penawaran harga excel"],
    interlinkTo: [
      "/templates/customer-list-template",
      "/templates/invoice-tracker-template",
      "/systems/custom-crm",
      "/templates/purchase-order-template",
    ],
  },
  {
    slug: "timesheet-template",
    section: "templates",
    status: "published",
    seoTitle: "Free Excel timesheet template by employee and project · PRIONATION",
    metaDescription:
      "Free Excel timesheet template: start, end and break, hours worked out for you, totals by employee, by month and by project against the hours you planned.",
    ogTitle: "Free Excel timesheet template by employee and project · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-30",
    updatedAt: "2027-01-02",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["timesheet template excel", "suivi des heures excel", "template timesheet excel"],
    interlinkTo: [
      "/templates/staff-roster-template",
      "/templates/job-cost-tracker-template",
      "/systems/custom-scheduling-system",
      "/guides/replace-excel-with-web-app",
    ],
  },
  {
    slug: "job-cost-tracker-template",
    section: "templates",
    status: "published",
    seoTitle: "Free Excel job costing template with weekly schedule · PRIONATION",
    metaDescription:
      "Free Excel job costing and project tracker template: planned cost, money spent, progress, expected margin and a weekly schedule of tasks for each job.",
    ogTitle: "Free Excel job costing template with weekly schedule · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-30",
    updatedAt: "2027-01-02",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["job costing template excel", "suivi de chantier excel gratuit", "template laporan proyek excel"],
    interlinkTo: [
      "/templates/timesheet-template",
      "/templates/quote-template",
      "/systems/custom-scheduling-system",
      "/templates/cash-flow-forecast-template",
    ],
  },
  {
    slug: "maintenance-log-template",
    section: "templates",
    status: "published",
    seoTitle: "Free Excel maintenance log: vehicles and equipment · PRIONATION",
    metaDescription:
      "Free Excel maintenance log template for equipment and vehicles: next service by date or by km, overdue alerts, repair history and cost per machine.",
    ogTitle: "Free Excel maintenance log: vehicles and equipment · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-30",
    updatedAt: "2027-01-02",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["maintenance log template excel", "suivi maintenance excel", "template jadwal maintenance excel"],
    interlinkTo: [
      "/templates/stock-inventory-template",
      "/templates/purchase-order-template",
      "/systems/custom-inventory-system",
      "/guides/replace-excel-with-web-app",
    ],
  },
  {
    slug: "cash-flow-forecast-template",
    section: "templates",
    status: "published",
    seoTitle: "Free Excel cash flow forecast template, 12 months · PRIONATION",
    metaDescription:
      "Free Excel cash flow forecast template for 12 months: late-paying customers included, lowest balance, alert months, and a test with lower sales.",
    ogTitle: "Free Excel cash flow forecast template, 12 months · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-30",
    updatedAt: "2027-01-02",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["cash flow forecast template excel", "plan de trésorerie excel gratuit", "template cash flow excel"],
    interlinkTo: [
      "/templates/cash-book-template",
      "/templates/invoice-tracker-template",
      "/systems/custom-client-portal",
      "/templates/job-cost-tracker-template",
    ],
  },
  {
    slug: "invoice-template",
    section: "templates",
    status: "published",
    seoTitle: "Free Excel invoice template that tracks who has paid · PRIONATION",
    metaDescription:
      "Free Excel invoice template: choose a number, print or save the invoice as PDF, and see at a glance what is paid, part paid or overdue. No email needed.",
    ogTitle: "Free Excel invoice template that tracks who has paid · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-30",
    updatedAt: "2026-12-30",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["invoice template excel", "modèle facture excel gratuit", "contoh invoice excel"],
    interlinkTo: [
      "/templates/invoice-tracker-template",
      "/templates/quote-template",
      "/guides/e-invoicing-2027",
      "/systems/custom-crm",
    ],
  },
  {
    slug: "delivery-note-template",
    section: "templates",
    status: "published",
    seoTitle: "Free Excel delivery note template you can print · PRIONATION",
    metaDescription:
      "Free Excel delivery note template: print it for signature, compare what was ordered with what was sent, and see which notes never came back signed.",
    ogTitle: "Free Excel delivery note template you can print · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-30",
    updatedAt: "2027-01-02",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["delivery note template excel", "modèle bon de livraison excel", "template surat jalan excel"],
    interlinkTo: [
      "/templates/order-tracker-template",
      "/templates/purchase-order-template",
      "/templates/invoice-template",
      "/systems/custom-inventory-system",
    ],
  },
  {
    slug: "expense-report-template",
    section: "templates",
    status: "published",
    seoTitle: "Free Excel expense report template with mileage · PRIONATION",
    metaDescription:
      "Free Excel expense report template: receipts, tax and mileage in one file, totals by category for any person and period, ready to print, sign and pay back.",
    ogTitle: "Free Excel expense report template with mileage · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-30",
    updatedAt: "2026-12-30",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["expense report template excel", "note de frais excel gratuit", "template laporan pengeluaran excel"],
    interlinkTo: [
      "/templates/cash-book-template",
      "/templates/timesheet-template",
      "/templates/cash-flow-forecast-template",
      "/systems/custom-client-portal",
    ],
  },
  {
    slug: "leave-tracker-template",
    section: "templates",
    status: "published",
    seoTitle: "Free Excel leave tracker 2027: requests and balances · PRIONATION",
    metaDescription:
      "Free Excel leave tracker template for 2027: requests, working days without holidays, days left per person and a calendar that shows who is away and when.",
    ogTitle: "Free Excel leave tracker 2027: requests and balances · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-30",
    updatedAt: "2027-01-02",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["leave tracker template excel 2027", "planning congés 2027 excel gratuit", "template cuti karyawan excel"],
    interlinkTo: [
      "/templates/staff-roster-template",
      "/templates/timesheet-template",
      "/systems/custom-scheduling-system",
      "/templates/expense-report-template",
    ],
  },
  {
    slug: "gantt-chart-template",
    section: "templates",
    status: "published",
    seoTitle: "Free Excel Gantt chart template with linked tasks · PRIONATION",
    metaDescription:
      "Free Excel Gantt chart template: type tasks and working days, link each one to the task before, and see the plan by day, week or month. No macros.",
    ogTitle: "Free Excel Gantt chart template with linked tasks · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-30",
    updatedAt: "2027-01-02",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["gantt chart template excel", "diagramme de gantt excel gratuit", "template gantt chart excel"],
    interlinkTo: [
      "/templates/job-cost-tracker-template",
      "/templates/timesheet-template",
      "/systems/custom-scheduling-system",
      "/templates/quote-template",
    ],
  },
  {
    slug: "asset-register-template",
    section: "templates",
    status: "published",
    seoTitle: "Free Excel asset register template with value today · PRIONATION",
    metaDescription:
      "Free Excel asset register template: who has what, price paid, estimated value today, warranties about to end and objects nobody has seen for a year.",
    ogTitle: "Free Excel asset register template with value today · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-30",
    updatedAt: "2027-01-02",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["asset register template excel", "inventaire matériel excel gratuit", "template inventaris barang excel"],
    interlinkTo: [
      "/templates/maintenance-log-template",
      "/templates/stock-inventory-template",
      "/systems/custom-inventory-system",
      "/templates/loan-amortization-template",
    ],
  },
  {
    slug: "sales-tracker-template",
    section: "templates",
    status: "published",
    seoTitle: "Free Excel sales tracker and pipeline dashboard · PRIONATION",
    metaDescription:
      "Free Excel sales tracker template: every open deal, its stage and next action, a dashboard of sales won against target, and results for each salesperson.",
    ogTitle: "Free Excel sales tracker and pipeline dashboard · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-30",
    updatedAt: "2027-01-02",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["sales tracker template excel", "tableau de bord commercial excel gratuit", "template laporan penjualan sales excel"],
    interlinkTo: [
      "/templates/customer-list-template",
      "/templates/quote-template",
      "/systems/custom-crm",
      "/templates/break-even-template",
    ],
  },
  {
    slug: "loan-amortization-template",
    section: "templates",
    status: "published",
    seoTitle: "Free Excel loan amortization schedule, extra payments · PRIONATION",
    metaDescription:
      "Free Excel loan amortization schedule: monthly payment, interest and principal for up to 360 payments, and what an extra amount each month would save.",
    ogTitle: "Free Excel loan amortization schedule, extra payments · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-30",
    updatedAt: "2026-12-30",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["loan amortization schedule excel", "tableau amortissement excel gratuit", "template cicilan pinjaman excel"],
    interlinkTo: [
      "/templates/cash-flow-forecast-template",
      "/templates/break-even-template",
      "/templates/asset-register-template",
      "/systems/custom-client-portal",
    ],
  },
  {
    slug: "break-even-template",
    section: "templates",
    status: "published",
    seoTitle: "Free Excel break-even template: sales needed per day · PRIONATION",
    metaDescription:
      "Free Excel break-even analysis template: sales you need per month and per open day, margin on each product, and a test of price cuts or higher rent.",
    ogTitle: "Free Excel break-even template: sales needed per day · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-30",
    updatedAt: "2027-01-02",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["break even analysis template excel", "seuil de rentabilité excel gratuit", "template bep excel"],
    interlinkTo: [
      "/templates/cash-flow-forecast-template",
      "/templates/sales-tracker-template",
      "/templates/loan-amortization-template",
      "/systems/custom-client-portal",
    ],
  },
  {
    slug: "project-tracker-template",
    section: "templates",
    status: "published",
    seoTitle: "Free Excel project tracker: projects, tasks, who is late · PRIONATION",
    metaDescription:
      "Free Excel project tracker template: every task with its owner and due date, progress per project, late work in red, and who has too much to do. No email.",
    ogTitle: "Free Excel project tracker: projects, tasks, who is late · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2027-01-02",
    updatedAt: "2027-01-02",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["project tracker template excel", "suivi de projet excel gratuit", "template tracking project excel"],
    interlinkTo: [
      "/templates/gantt-chart-template",
      "/templates/action-plan-template",
      "/templates/job-cost-tracker-template",
      "/systems/custom-client-portal",
    ],
  },
  {
    slug: "production-schedule-template",
    section: "templates",
    status: "published",
    seoTitle: "Free Excel production schedule with station load per day · PRIONATION",
    metaDescription:
      "Free Excel production schedule template for workshops and bakeries: orders by station and day, hours left, and overloaded days in red before you promise a date.",
    ogTitle: "Free Excel production schedule with station load per day · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2027-01-02",
    updatedAt: "2027-01-02",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["production schedule template excel", "planning de production excel gratuit", "template jadwal produksi excel"],
    interlinkTo: [
      "/templates/bill-of-materials-template",
      "/templates/stock-inventory-template",
      "/guides/bakery-management-software",
      "/systems/custom-scheduling-system",
    ],
  },
  {
    slug: "vendor-comparison-template",
    section: "templates",
    status: "published",
    seoTitle: "Free Excel vendor comparison: weighted score and 3-year cost · PRIONATION",
    metaDescription:
      "Free Excel vendor comparison template: score up to four vendors on your own criteria, rule out those missing a must-have, and compare their cost over three years.",
    ogTitle: "Free Excel vendor comparison: weighted score and 3-year cost · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2027-01-02",
    updatedAt: "2027-01-02",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["vendor comparison template excel", "tableau comparatif fournisseurs excel", "template perbandingan vendor excel"],
    interlinkTo: [
      "/guides/choose-custom-software-development-company",
      "/guides/erp-cost-for-small-business",
      "/templates/purchase-order-template",
      "/systems/custom-crm",
    ],
  },
  {
    slug: "kpi-dashboard-template",
    section: "templates",
    status: "published",
    seoTitle: "Free Excel KPI dashboard: targets, trend and status · PRIONATION",
    metaDescription:
      "Free Excel KPI dashboard template: type one figure a month for each indicator and see what is on target, close or off target, with the change and the average.",
    ogTitle: "Free Excel KPI dashboard: targets, trend and status · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2027-01-02",
    updatedAt: "2027-01-02",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["kpi dashboard template excel", "tableau de bord kpi excel gratuit", "template dashboard kpi excel"],
    interlinkTo: [
      "/templates/business-budget-template",
      "/templates/sales-tracker-template",
      "/templates/action-plan-template",
      "/systems/custom-client-portal",
    ],
  },
  {
    slug: "work-order-template",
    section: "templates",
    status: "published",
    seoTitle: "Free Excel work order template with a job register · PRIONATION",
    metaDescription:
      "Free Excel work order template: print a sheet for the technician, get it signed, and follow every job in a register with late work, hours and parts cost.",
    ogTitle: "Free Excel work order template with a job register · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2027-01-02",
    updatedAt: "2027-01-02",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["work order template excel", "bon de travail excel gratuit", "template work order excel"],
    interlinkTo: [
      "/templates/maintenance-log-template",
      "/templates/quote-template",
      "/templates/invoice-template",
      "/systems/custom-scheduling-system",
    ],
  },
  {
    slug: "action-plan-template",
    section: "templates",
    status: "published",
    seoTitle: "Free Excel action plan template: goals, actions, owners · PRIONATION",
    metaDescription:
      "Free Excel action plan template: three to five measurable goals, the actions behind each one, who does them and by when, with late actions shown in red.",
    ogTitle: "Free Excel action plan template: goals, actions, owners · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2027-01-02",
    updatedAt: "2027-01-02",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["action plan template excel", "plan d'action excel gratuit", "template action plan excel"],
    interlinkTo: [
      "/templates/project-tracker-template",
      "/templates/kpi-dashboard-template",
      "/templates/gantt-chart-template",
      "/systems/custom-client-portal",
    ],
  },
  {
    slug: "price-calculator-template",
    section: "templates",
    status: "published",
    seoTitle: "Free Excel price calculator: full cost, margin, price list · PRIONATION",
    metaDescription:
      "Free Excel selling price calculator: materials, work time and overheads give the full cost and the price to charge. Shows products sold at a loss. No email.",
    ogTitle: "Free Excel price calculator: full cost, margin, price list · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2027-01-02",
    updatedAt: "2027-01-02",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["pricing calculator excel", "calcul prix de vente excel", "cara menghitung harga jual excel"],
    interlinkTo: [
      "/templates/bill-of-materials-template",
      "/templates/break-even-template",
      "/templates/quote-template",
      "/systems/custom-inventory-system",
    ],
  },
  {
    slug: "business-budget-template",
    section: "templates",
    status: "published",
    seoTitle: "Free Excel business budget template: budget vs actual · PRIONATION",
    metaDescription:
      "Free Excel business budget template for 12 months: income and costs planned, actual figures beside them, the gap since January and a result for each month.",
    ogTitle: "Free Excel business budget template: budget vs actual · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2027-01-02",
    updatedAt: "2027-01-02",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["business budget template excel", "budget entreprise excel gratuit", "template anggaran perusahaan excel"],
    interlinkTo: [
      "/templates/cash-flow-forecast-template",
      "/templates/kpi-dashboard-template",
      "/templates/break-even-template",
      "/systems/custom-client-portal",
    ],
  },
  {
    slug: "attendance-sheet-template",
    section: "templates",
    status: "published",
    seoTitle: "Free Excel attendance sheet with time in and time out · PRIONATION",
    metaDescription:
      "Free Excel attendance sheet with time in and time out: hours worked, minutes late, absences, sick days and leave per person each month, plus a page to sign.",
    ogTitle: "Free Excel attendance sheet with time in and time out · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2027-01-02",
    updatedAt: "2027-01-02",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["attendance sheet template excel", "feuille de présence excel gratuite", "template absensi karyawan excel"],
    interlinkTo: [
      "/templates/timesheet-template",
      "/templates/staff-roster-template",
      "/templates/leave-tracker-template",
      "/systems/custom-scheduling-system",
    ],
  },
  {
    slug: "packing-list-template",
    section: "templates",
    status: "published",
    seoTitle: "Free Excel packing list template: weight and volume · PRIONATION",
    metaDescription:
      "Free Excel packing list template: boxes, pieces, net and gross weight, volume in m³ and the volumetric weight your carrier may charge. Ready to print.",
    ogTitle: "Free Excel packing list template: weight and volume · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2027-01-02",
    updatedAt: "2027-01-02",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["packing list template excel", "liste de colisage excel gratuite", "contoh packing list excel"],
    interlinkTo: [
      "/templates/delivery-note-template",
      "/templates/invoice-template",
      "/templates/order-tracker-template",
      "/systems/custom-inventory-system",
    ],
  },
  {
    slug: "bill-of-materials-template",
    section: "templates",
    status: "published",
    seoTitle: "Free Excel bill of materials: cost and parts to buy · PRIONATION",
    metaDescription:
      "Free Excel bill of materials (BOM) template: parts per product with waste, cost of one unit, how many you can make from stock, and what to buy for the plan.",
    ogTitle: "Free Excel bill of materials: cost and parts to buy · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2027-01-02",
    updatedAt: "2027-01-02",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["bill of materials template excel", "nomenclature produit excel", "template bill of materials excel"],
    interlinkTo: [
      "/templates/production-schedule-template",
      "/templates/price-calculator-template",
      "/templates/stock-inventory-template",
      "/systems/custom-inventory-system",
    ],
  },
  {
    slug: "bank-reconciliation-template",
    section: "templates",
    status: "published",
    seoTitle: "Free Excel bank reconciliation: finds the missing lines · PRIONATION",
    metaDescription:
      "Free Excel bank reconciliation template: paste the bank statement and your books, and see which lines match, which are missing and why the balances differ.",
    ogTitle: "Free Excel bank reconciliation: finds the missing lines · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2027-01-02",
    updatedAt: "2027-01-02",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["bank reconciliation template excel", "rapprochement bancaire excel gratuit", "contoh rekonsiliasi bank excel"],
    interlinkTo: [
      "/templates/cash-book-template",
      "/templates/invoice-tracker-template",
      "/templates/cash-flow-forecast-template",
      "/systems/custom-client-portal",
    ],
  },
  {
    slug: "skills-matrix-template",
    section: "templates",
    status: "published",
    seoTitle: "Free Excel skills matrix: who can do what, and training · PRIONATION",
    metaDescription:
      "Free Excel skills matrix template for a team: who can do each job alone, which skills depend on one person, and which certificates need renewing soon.",
    ogTitle: "Free Excel skills matrix: who can do what, and training · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2027-01-02",
    updatedAt: "2027-01-02",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["skills matrix template excel", "matrice de compétences excel gratuite", "template matriks kompetensi excel"],
    interlinkTo: [
      "/templates/staff-roster-template",
      "/templates/attendance-sheet-template",
      "/templates/leave-tracker-template",
      "/systems/custom-scheduling-system",
    ],
  },
  {
    slug: "booking-schedule-template",
    section: "templates",
    status: "published",
    seoTitle: "Free Excel booking schedule that spots double bookings · PRIONATION",
    metaDescription:
      "Free Excel booking template for rooms, vehicles and equipment: double bookings turn red, a day view shows what is free, and hours and amounts add up by month.",
    ogTitle: "Free Excel booking schedule that spots double bookings · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2027-01-02",
    updatedAt: "2027-01-02",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["booking schedule template excel", "planning de réservation excel gratuit", "template jadwal booking excel"],
    interlinkTo: [
      "/templates/staff-roster-template",
      "/templates/asset-register-template",
      "/templates/work-order-template",
      "/systems/custom-scheduling-system",
    ],
  },
];

// ── Utilities consumed by sitemap.ts / generateStaticParams / footer ─────────

export function getPublishedPages(section?: PageSection): PageMeta[] {
  // Bulk kill-switch: CONTENT_LOOP_KILL=1 drops EVERY loop-generated page from
  // the sitemap + static build on the next deploy (one env toggle in Vercel).
  // Per-page takedown is just flipping that page's status to "draft".
  const killLoop = process.env.CONTENT_LOOP_KILL === "1";
  return pages.filter(
    (p) =>
      p.status === "published" &&
      !(killLoop && p.loopGenerated) &&
      (section ? p.section === section : true),
  );
}

// Newest real content date across published pages. Used as an honest, stable
// <lastmod> for the sitemap index and the standalone core pages (home/anchor/
// glossary) instead of a build-time now() that would falsely churn every deploy.
// ISO date-only strings sort lexically. Falls back to the launch date.
export function latestPublishedDate(): string {
  const dates = getPublishedPages()
    .map((p) => p.updatedAt || p.publishedAt)
    .filter(Boolean)
    .sort();
  return dates[dates.length - 1] ?? "2026-05-31";
}

export function getPageBySlug(
  section: PageSection,
  slug: string,
): PageMeta | undefined {
  return pages.find((p) => p.section === section && p.slug === slug);
}

export function getAllSlugs(section: PageSection): string[] {
  return getPublishedPages(section).map((p) => p.slug);
}
