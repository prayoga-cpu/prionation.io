import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import previews from "@/lib/content/template-previews.json";
import { getPublishedPages } from "@/lib/content/pages";
import { templateImages } from "@/lib/content/template-images";
import { pagesContent } from "@/lib/content/text";
import nextConfig from "@/next.config";

const LOCALES = ["en", "fr", "id"] as const;
const slugs = getPublishedPages("templates").map((p) => p.slug);

describe("template pages", () => {
  it("each have a preview and a different real file per language", () => {
    expect(Object.keys(previews).sort()).toEqual([...slugs].sort());
    const files = Object.values(previews).flatMap((p) => LOCALES.map((l) => p[l].file));
    expect(new Set(files).size).toBe(slugs.length * LOCALES.length);
    for (const f of files) {
      const path = join(process.cwd(), "public", f);
      expect(existsSync(path), f).toBe(true);
      expect(readFileSync(path).subarray(0, 2).toString(), f).toBe("PK"); // a zip, as every .xlsx is
    }
    expect(readdirSync(join(process.cwd(), "public/templates")).length).toBe(files.length);
  });

  it("show two pictures drawn from the file, in every language", () => {
    for (const slug of slugs) for (const l of LOCALES) {
      const pictures = templateImages(slug, l);
      expect(pictures.length, `${l} ${slug}`).toBe(2);
      for (const p of pictures) {
        expect(previews[slug as keyof typeof previews][l].sheets, p.src).toContain(p.sheet);
        expect(p.height, p.src).toBeGreaterThan(150);
        expect(readFileSync(join(process.cwd(), "public", p.src)).subarray(8, 12).toString(), p.src).toBe("WEBP");
      }
    }
  });

  it("show rows as wide as their header", () => {
    for (const p of Object.values(previews)) for (const l of LOCALES) for (const r of p[l].rows) expect(r.length).toBe(p[l].head.length);
  });

  it("name in the text only sheets that exist in the file", () => {
    for (const slug of slugs) for (const l of LOCALES) {
      const table = pagesContent[l].templates![slug].sections[0].table!;
      const sheets = previews[slug as keyof typeof previews][l].sheets;
      for (const [name] of table.rows) expect(sheets.some((s) => name === s || name.startsWith(s)), `${l} ${slug}: ${name}`).toBe(true);
    }
  });

  it("keep titles different across languages and pages", () => {
    const titles = LOCALES.flatMap((l) => slugs.map((s) => pagesContent[l].templates![s].seoTitle));
    expect(new Set(titles).size).toBe(titles.length);
  });

  it("are not hidden behind the bare-URL redirect", async () => {
    const all = await nextConfig.redirects!();
    const list = Array.isArray(all) ? all : [];
    const rule = list.find((r) => r.source.startsWith("/templates/"))!;
    const re = new RegExp(`^/templates/(${rule.source.match(/\((.*)\)/)![1]})$`);
    expect(re.test("/templates/cash-book-template")).toBe(true);
    expect(re.test("/templates/cash-book-template.xlsx")).toBe(false);
  });
});
