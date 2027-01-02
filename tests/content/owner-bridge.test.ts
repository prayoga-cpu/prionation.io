import { describe, expect, it } from "vitest";
import { OWNER_BRIDGE, OWNER_TOOLS } from "@/lib/content/owner-bridge";
import { getPublishedPages } from "@/lib/content/pages";

describe("owner bridge", () => {
  const published = new Set(getPublishedPages().map((p) => `${p.section}/${p.slug}`));

  it("points every page to a published guide", () => {
    for (const [from, guide] of Object.entries(OWNER_BRIDGE)) {
      expect(published.has(`guides/${guide}`), `${from} → ${guide}`).toBe(true);
    }
  });

  it("covers every published framework and intelligence page", () => {
    for (const key of published) {
      if (key.startsWith("frameworks/") || key.startsWith("intelligence/")) {
        if (OWNER_TOOLS.has(key.slice("frameworks/".length))) expect(OWNER_BRIDGE[key], key).toBeUndefined();
        else expect(OWNER_BRIDGE[key], key).toBeDefined();
      }
    }
  });
});
