import { describe, expect, it } from "vitest";
import { pagesEn } from "@/lib/content/text/en";
import { pagesFr } from "@/lib/content/text/fr";
import { pagesId } from "@/lib/content/text/id";

// Search results cut descriptions at roughly 160 characters. The site's limit,
// set in v3.30.8, is 170: past that the part people read first is cut.
const LOCALES = { en: pagesEn, fr: pagesFr, id: pagesId } as const;

describe("guide and case study snippets", () => {
  for (const [locale, pages] of Object.entries(LOCALES)) {
    for (const section of ["systems", "templates", "guides", "showcases"] as const) {
      it(`keeps ${locale} ${section} descriptions within 170 characters`, () => {
        const tooLong = Object.entries(pages[section] ?? {})
          .filter(([, page]) => page.metaDescription.length > 170)
          .map(([slug, page]) => `${slug} (${page.metaDescription.length})`);
        expect(tooLong).toEqual([]);
      });
    }
  }
});
