import { describe, expect, it } from "vitest";
import { getPublishedPages, type PageSection } from "@/lib/content/pages";
import { GUIDE_CLUSTERS, HUBS, TEMPLATE_CLUSTERS, UI, formatDay, type HubLocale } from "@/lib/content/hubs";
import { pagesContent } from "@/lib/content/text";

const LOCALES: HubLocale[] = ["en", "fr", "id"];
const SECTIONS: PageSection[] = ["systems", "templates", "guides", "showcases", "frameworks", "intelligence"];

describe("content hubs", () => {
  it("puts every published guide in exactly one topic group", () => {
    const grouped = GUIDE_CLUSTERS.flatMap((c) => c.slugs);
    expect(new Set(grouped).size).toBe(grouped.length);
    for (const page of getPublishedPages("guides")) {
      expect(grouped, `guide "${page.slug}" is missing from GUIDE_CLUSTERS`).toContain(page.slug);
    }
  });

  it("only groups guides that exist", () => {
    const known = new Set(getPublishedPages("guides").map((p) => p.slug));
    for (const slug of GUIDE_CLUSTERS.flatMap((c) => c.slugs)) expect(known.has(slug), slug).toBe(true);
  });

  it("puts every published template in exactly one job group", () => {
    const grouped = TEMPLATE_CLUSTERS.flatMap((c) => c.slugs);
    expect(new Set(grouped).size).toBe(grouped.length);
    expect([...grouped].sort()).toEqual(getPublishedPages("templates").map((p) => p.slug).sort());
    for (const l of LOCALES) expect(HUBS[l].templates.metaDescription).toContain(String(grouped.length));
  });

  it("gives each locale its own hub title and description, within snippet length", () => {
    for (const section of SECTIONS) {
      const titles = LOCALES.map((l) => HUBS[l][section].metaTitle);
      expect(new Set(titles).size).toBe(LOCALES.length);
      for (const l of LOCALES) {
        const hub = HUBS[l][section];
        expect(hub.metaTitle.endsWith(" · PRIONATION")).toBe(true);
        expect(hub.metaTitle.length).toBeLessThanOrEqual(80);
        expect(hub.metaDescription.length).toBeLessThanOrEqual(170);
      }
    }
  });

  it("has every card field a hub needs in every locale", () => {
    for (const l of LOCALES) {
      for (const section of SECTIONS) {
        for (const page of getPublishedPages(section)) {
          const text = pagesContent[l][section]?.[page.slug];
          expect(text, `${l}/${section}/${page.slug}`).toBeDefined();
          expect(text!.seoTitle.length).toBeGreaterThan(0);
          expect(text!.badge.length).toBeGreaterThan(0);
        }
      }
      expect(Object.keys(UI[l]).sort()).toEqual(Object.keys(UI.en).sort());
    }
  });

  it("formats the updated date the same way on server and client", () => {
    expect(formatDay("2026-12-14", "en")).toBe("14 December 2026");
    expect(formatDay("2026-12-14", "fr")).toBe("14 décembre 2026");
    expect(formatDay("2026-03-01", "id")).toBe("1 Maret 2026");
  });
});
