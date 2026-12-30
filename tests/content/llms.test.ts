import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { getPublishedPages } from "@/lib/content/pages";

// public/llms.txt is written by hand: this keeps it from missing a guide again
// (it listed 9 of 16 until v3.30.3).
describe("llms.txt", () => {
  const text = readFileSync(join(process.cwd(), "public/llms.txt"), "utf8");

  it("lists every published guide", () => {
    for (const page of getPublishedPages("guides")) {
      expect(text, page.slug).toContain(`https://www.prionation.io/en/guides/${page.slug})`);
    }
  });

  it("lists every systems page", () => {
    for (const page of getPublishedPages("systems")) {
      expect(text, page.slug).toContain(`https://www.prionation.io/en/systems/${page.slug})`);
    }
  });

  it("lists every template", () => {
    for (const page of getPublishedPages("templates")) {
      expect(text, page.slug).toContain(`https://www.prionation.io/en/templates/${page.slug})`);
    }
  });

  it("never names the cancelled ACTE project", () => {
    expect(text).not.toMatch(/\bACTE\b/i);
  });
});
