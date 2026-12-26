import { describe, expect, it } from "vitest";
import { getPublishedPages, type PageSection } from "@/lib/content/pages";
import { PAGE_SOURCES } from "@/lib/content/sources";
import { pagesContent } from "@/lib/content/text";

const LOCALES = ["en", "fr", "id"] as const;

describe("cited sources", () => {
  it("only cite published pages, over https", () => {
    for (const [key, list] of Object.entries(PAGE_SOURCES)) {
      const [section, slug] = key.split("/") as [PageSection, string];
      const published = getPublishedPages(section).map((p) => p.slug);
      expect(published, key).toContain(slug);
      for (const s of list) expect(s.url.startsWith("https://"), s.url).toBe(true);
    }
  });

  it("are used in the text of every language they are listed for", () => {
    for (const [key, list] of Object.entries(PAGE_SOURCES)) {
      const [section, slug] = key.split("/") as [PageSection, string];
      for (const locale of LOCALES) {
        const page = pagesContent[locale][section]?.[slug];
        expect(page, `${locale} ${key}`).toBeDefined();
        const text = JSON.stringify(page);
        for (const s of list) {
          if (s.locales && !s.locales.includes(locale)) continue;
          expect(text, `${locale} ${key} should mention ${s.mention}`).toContain(s.mention);
        }
      }
    }
  });
});
