// The older framework, intelligence and AI-engineering pages were written for
// technical teams, yet Bing already ranks them for long questions (Bing keyword
// report, 14 Dec 2026). Each one points owners to the guide that answers the
// same question in their terms, and to the Blueprint Sprint.
//
// Key: "<section>/<slug>" for cluster pages, or the pillar page's own name.
// Value: the slug of a published guide (checked in tests/content/owner-bridge.test.ts).
export const OWNER_BRIDGE: Record<string, string> = {
  "frameworks/ai-build-vs-buy-calculator": "custom-system-vs-no-code-vs-off-the-shelf",
  "frameworks/pod-vs-hire-cost-model": "custom-operations-system-cost",
  "frameworks/8-week-build-readiness-checklist": "scope-system-to-replace-spreadsheets",
  "intelligence/ai-bottlenecks-mid-market-logistics": "custom-delivery-transport-software",
  "intelligence/ai-lead-generation-mid-market": "custom-business-management-software",
  anchor: "fixed-price-vs-hourly-custom-software",
  glossary: "custom-software-for-small-business",
  manifesto: "fixed-price-vs-hourly-custom-software",
};

export function ownerGuideFor(key: string): string | undefined {
  return OWNER_BRIDGE[key];
}

// Free tools written for owners: no "this page is for technical teams" bridge.
// The tool comes first on the page, with what it cannot do right under it.
export const OWNER_TOOLS: ReadonlySet<string> = new Set([
  "selling-price-calculator",
  "manual-work-cost-calculator",
  "software-comparison-tool",
  "invoice-generator",
  "safety-stock-calculator",
  "sku-generator",
]);
