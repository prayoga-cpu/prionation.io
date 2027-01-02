import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { INTERLINKS } from "@/lib/content/interlink";
import { getPublishedPages, pages } from "@/lib/content/pages";
import { SYSTEM_PAGES } from "@/lib/content/systems";
import { pagesContent } from "@/lib/content/text";

const LOCALES = ["en", "fr", "id"] as const;
const pub = (p: string) => existsSync(join(process.cwd(), "public", p));

describe("systems pages", () => {
  it("each have an image on disk, alt text and a live case study", () => {
    const live = new Set(getPublishedPages().map((p) => `/${p.section}/${p.slug}`));
    const slugs = getPublishedPages("systems").map((p) => p.slug);
    expect(Object.keys(SYSTEM_PAGES).sort()).toEqual([...slugs].sort());
    for (const s of Object.values(SYSTEM_PAGES)) {
      expect(pub(s.image), s.image).toBe(true);
      expect(live.has(s.showcase), s.showcase).toBe(true);
      for (const l of LOCALES) expect(s.alt[l].length).toBeGreaterThan(20);
    }
  });

  it("never publish our own price beyond the €300 sprint", () => {
    for (const l of LOCALES) {
      const text = JSON.stringify(pagesContent[l].systems);
      expect(text).not.toMatch(/(MVP Launch|Development Partner)[^.]{0,60}[€$]/);
    }
  });

  it("have a stock template file for every language", () => {
    for (const f of ["stock-template", "modele-gestion-stock", "template-stok-barang"]) expect(pub(`templates/${f}.xlsx`), f).toBe(true);
  });
});

describe("internal links", () => {
  it("only point at pages that exist", () => {
    const live = new Set(getPublishedPages().map((p) => `/${p.section}/${p.slug}`));
    const extra = (h: string) => h.startsWith("/ai-product-engineering-for-mid-market-companies");
    for (const p of pages) for (const h of p.interlinkTo) expect(live.has(h) || extra(h), `${p.slug} → ${h}`).toBe(true);
    for (const { href } of INTERLINKS) expect(live.has(href) || extra(href), href).toBe(true);
  });

  it("give every systems, template and 2027 page a link inside another page's text, in every language", () => {
    const added = INTERLINKS.filter((l) => l.href.startsWith("/systems/") || l.href.startsWith("/templates/") || l.href.includes("2027"));
    const targets = new Set(added.map((l) => l.href));
    for (const section of ["systems", "templates"] as const) {
      for (const p of getPublishedPages(section)) expect(targets.has(`/${section}/${p.slug}`), p.slug).toBe(true);
    }
    for (const l of LOCALES) {
      const texts = pages.map((p) => ({ path: `/${p.section}/${p.slug}`, text: JSON.stringify(pagesContent[l][p.section]?.[p.slug]?.sections ?? "").toLowerCase() }));
      for (const link of added) {
        const from = texts.filter((t) => t.path !== link.href && link.phrases[l].some((p) => t.text.includes(p.toLowerCase())));
        expect(from.length, `${l} ${link.href}`).toBeGreaterThan(0);
      }
    }
  });
});
