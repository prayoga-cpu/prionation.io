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
  | "intelligence";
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
    seoTitle: "How we built a POS that 12 cafés and restaurants use every day · PRIONATION",
    metaDescription:
      "Epidom started with one café and a spreadsheet that kept breaking. Today 12 cafés, bakeries and restaurants in France and Indonesia use its POS, stock and staff system every day.",
    ogTitle: "Epidom: a POS that 12 cafés and restaurants use every day · PRIONATION.io",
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
      ANCHOR_PATH,
      "/guides/scope-system-to-replace-spreadsheets",
    ],
  },
  {
    slug: "expeditop",
    section: "showcases",
    status: "published",
    seoTitle: "Expeditop: from Airtable and n8n to its own platform · PRIONATION",
    metaDescription:
      "Expeditop, a French transport marketplace, moved off Airtable and n8n to its own platform, with Stripe payments and an AI request form. About 70 updates shipped between 23 September and 26 November 2026.",
    ogTitle: "Expeditop: from Airtable and n8n to its own platform · PRIONATION.io",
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
      ANCHOR_PATH,
      "/intelligence/ai-bottlenecks-mid-market-logistics",
      "/guides/custom-operations-system-cost",
    ],
  },
  {
    slug: "the-lead-agent",
    section: "showcases",
    status: "published",
    seoTitle: "The Lead Agent — real estate AI, Australia · PRIONATION",
    metaDescription:
      "How PRIONATION built AI lead qualification for The Lead Agent in Australia. Conversion lift, time per qualified lead, and what AI can't fix in sales.",
    ogTitle: "The Lead Agent — real estate lead gen AI · PRIONATION.io",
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
    ],
  },
  {
    slug: "serrurier-paris-express",
    section: "showcases",
    status: "published",
    seoTitle: "Serrurier Paris Express — locksmith lead site, Paris · PRIONATION",
    metaDescription:
      "A bilingual, price-first lead site for an independent Paris locksmith: a public price grid, 68 pages per language for real searches, a hardened quote form and no invented reviews.",
    ogTitle: "Serrurier Paris Express — price-first locksmith site · PRIONATION.io",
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
    seoTitle: "GLVitr'Clean — local cleaning company site, Essonne · PRIONATION",
    metaDescription:
      "GLVitr'Clean's bilingual site: 224 pages for local searches, real before-and-after jobs, a quote form on an edge function, and tax-credit claims that a compliance check keeps honest.",
    ogTitle: "GLVitr'Clean — local cleaning company site · PRIONATION.io",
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
    seoTitle: "Clipbored — free clipboard and to-do app, built in-house · PRIONATION",
    metaDescription:
      "Clipbored is PRIONATION's own free app: a clipboard with history and a to-do list in one place. It works offline and without an account, in 5 languages. Try it on this page.",
    ogTitle: "Clipbored — our own clipboard and to-do app · PRIONATION.io",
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
    slug: "ai-build-vs-buy-calculator",
    section: "frameworks",
    status: "published",
    seoTitle: "AI build vs buy calculator · PRIONATION.io",
    metaDescription:
      "Input 6 variables about your workflow. Get a recommended path: build custom AI, buy SaaS, or hybrid. Decision framework for mid-market operators.",
    ogTitle: "AI build vs buy calculator · PRIONATION.io",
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
    seoTitle: "Pod vs hire — real cost model · PRIONATION.io",
    metaDescription:
      "The full loaded cost of a PRIONATION pod vs an in-house AI engineer hire. Interactive model with salary, benefits, recruitment, and ramp time.",
    ogTitle: "Pod vs hire — real cost model · PRIONATION.io",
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
    seoTitle: "8-week build readiness checklist · PRIONATION",
    metaDescription:
      "25-item self-assessment across data readiness, stakeholder alignment, success criteria, infrastructure, and commercial commitment. Know if you're ready to build.",
    ogTitle: "8-week AI build readiness checklist · PRIONATION.io",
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
    seoTitle: "Custom software cost: what you really pay · PRIONATION",
    metaDescription:
      "What decides the price of a system that replaces your spreadsheets, what you keep paying after launch, and how to get a fixed price before you commit.",
    ogTitle: "Custom software cost: what you really pay · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-14",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: [
      "custom operations system cost",
      "cost to replace spreadsheets with software",
      "custom business software price small business",
    ],
    interlinkTo: [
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
    seoTitle: "How to write a software project brief · PRIONATION",
    metaDescription:
      "A one-page brief any owner can write before talking to a developer: the job, the people, the data, the tools, the rules and the date.",
    ogTitle: "How to write a software project brief · PRIONATION",
    audience: "owner",
    schema: "HowTo",
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-14",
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
    ],
  },
  {
    slug: "fixed-price-vs-hourly-custom-software",
    section: "guides",
    status: "published",
    seoTitle: "Fixed price vs hourly for custom software · PRIONATION",
    metaDescription:
      "Who carries the risk when the work takes longer than planned, when hourly is the right choice, and what makes a fixed price one you can trust.",
    ogTitle: "Fixed price vs hourly for custom software · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02",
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
    seoTitle: "Custom system, no-code tool or off-the-shelf app · PRIONATION",
    metaDescription:
      "When a spreadsheet or a no-code tool is still the right choice, the signs you have outgrown it, and when a ready-made app or your own system fits better.",
    ogTitle: "Custom system, no-code tool or off-the-shelf app · PRIONATION",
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
    ],
  },

  {
    slug: "move-off-airtable-to-your-own-system",
    section: "guides",
    status: "published",
    seoTitle: "Airtable alternative: when to move to your own system · PRIONATION",
    metaDescription:
      "The signs you have outgrown Airtable, your options besides building your own, and how to move one job at a time without stopping the business. Starts with a €300 sprint.",
    ogTitle: "Airtable alternative: when to move to your own system · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-03",
    updatedAt: "2026-12-03",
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
    ],
  },
  {
    slug: "custom-software-for-small-business",
    section: "guides",
    status: "published",
    seoTitle: "Custom software for small business: how it works · PRIONATION",
    metaDescription:
      "What custom software means for a business of 20 to 200 people, when it is worth it, what you should receive and the questions to ask any developer. Starts with a €300 sprint.",
    ogTitle: "Custom software for small business: how it works · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-03",
    updatedAt: "2026-12-14",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: [
      "custom software for small business",
      "logiciel sur mesure PME",
      "jasa pembuatan software custom",
    ],
    interlinkTo: [
      "/guides/custom-software-development-steps",
      "/guides/turn-excel-spreadsheet-into-web-app",
      "/guides/custom-operations-system-cost",
      "/guides/custom-system-vs-no-code-vs-off-the-shelf",
      "/showcases/epidom",
    ],
  },

  {
    slug: "turn-excel-spreadsheet-into-web-app",
    section: "guides",
    status: "published",
    seoTitle: "Excel to web app: 3 ways, and what to move first · PRIONATION",
    metaDescription:
      "Excel to web app: the signs your spreadsheet has outgrown Excel, three ways to turn it into a web app, and what to move first.",
    ogTitle: "Excel to web app: 3 ways, and what to move first · PRIONATION",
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
      "/guides/custom-system-vs-no-code-vs-off-the-shelf",
      "/guides/move-off-airtable-to-your-own-system",
      "/guides/scope-system-to-replace-spreadsheets",
    ],
  },
  {
    slug: "mvp-first-version-of-your-system",
    section: "guides",
    status: "published",
    seoTitle: "What an MVP is, and what to put in yours · PRIONATION",
    metaDescription:
      "What a minimum viable product means for a system that replaces your spreadsheets, how it differs from a prototype, and what belongs in the first version.",
    ogTitle: "What an MVP is, and what to put in yours · PRIONATION",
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
    seoTitle: "Do you need an ERP? ERP vs a custom system · PRIONATION",
    metaDescription:
      "What an ERP is, when a business of 20 to 200 people needs one, when it will not fit how you work, and how a custom system can sit beside the tools you keep.",
    ogTitle: "Do you need an ERP? ERP vs a custom system · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "2026-12-03",
    updatedAt: "2026-12-14",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: [
      "ERP for small business",
      "ERP pour PME",
      "ERP untuk UMKM",
    ],
    interlinkTo: [
      "/guides/turn-excel-spreadsheet-into-web-app",
      "/guides/custom-software-for-small-business",
      "/guides/custom-system-vs-no-code-vs-off-the-shelf",
      "/showcases/epidom",
    ],
  },

  // Added 2026-12-14 from the Dec 2026 Search Console review. One page goes
  // live per week: flip the next draft to "published" and set both dates.
  {
    slug: "custom-software-development-steps",
    section: "guides",
    status: "published",
    seoTitle: "Custom software development: the steps, for owners · PRIONATION",
    metaDescription:
      "The six steps of a custom software project seen from the owner's side: what you do, what you receive and what to check at each one.",
    ogTitle: "Custom software development: the steps, for owners · PRIONATION",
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
    status: "draft",
    seoTitle: "Custom ERP for a small business: buy, extend or build · PRIONATION",
    metaDescription:
      "The three things people mean by a custom ERP, when each one is justified for a business of 20 to 200 people, and why you should rarely build the accounting part.",
    ogTitle: "Custom ERP for a small business: buy, extend or build · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "",
    updatedAt: "",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["custom ERP for small business", "ERP sur mesure PME", "ERP custom perusahaan"],
    interlinkTo: ["/guides/erp-or-custom-software-for-small-business", "/guides/custom-operations-system-cost", "/showcases/epidom"],
  },
  {
    slug: "replace-excel-with-web-app",
    section: "guides",
    status: "draft",
    seoTitle: "Replace Excel with a web app: converter, no-code or custom · PRIONATION",
    metaDescription:
      "Spreadsheet-to-app converters, no-code databases and custom systems compared: what each one keeps from your Excel file, where each stops, and how to choose.",
    ogTitle: "Replace Excel with a web app: converter, no-code or custom · PRIONATION",
    audience: "owner",
    schema: "Article",
    publishedAt: "",
    updatedAt: "",
    sitemapPriority: 0.85,
    changeFreq: "monthly",
    tier1Keywords: ["replace Excel with web app", "spreadsheet to app converter", "convertisseur Excel application web"],
    interlinkTo: ["/guides/turn-excel-spreadsheet-into-web-app", "/guides/move-off-airtable-to-your-own-system", "/guides/custom-system-vs-no-code-vs-off-the-shelf"],
  },

  // ── INTELLIGENCE ──────────────────────────────────────────────────────────
  {
    slug: "ai-bottlenecks-mid-market-logistics",
    section: "intelligence",
    status: "published",
    seoTitle: "AI bottlenecks in mid-market logistics · PRIONATION",
    metaDescription:
      "The 4 operational bottlenecks AI consistently breaks in mid-market logistics. First-party observations from the Expedion × Expeditop engagement.",
    ogTitle: "AI bottlenecks in mid-market logistics · PRIONATION.io",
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
    seoTitle: "AI for mid-market lead generation · PRIONATION",
    metaDescription:
      "What actually works when AI meets lead generation at the mid-market level. First-party observations from The Lead Agent engagement.",
    ogTitle:
      "AI for mid-market lead generation — what actually works · PRIONATION",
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
