import { describe, expect, it } from "vitest";
import { bookHref, readBookHash } from "@/lib/content/next-step";
import { templateLimits } from "@/lib/content/template-limits";
import { getPublishedPages } from "@/lib/content/pages";
import { bookingSchema } from "@/lib/forms/schemas";

const LOCALES = ["en", "fr", "id"] as const;

describe("from a free file to a conversation", () => {
  it("opens the right form and keeps the page the visitor came from", () => {
    for (const tab of ["call", "quote"] as const) {
      const href = bookHref(tab, "templates/stock-inventory-template");
      expect(readBookHash(href.slice("/book".length))).toEqual({ tab, from: "templates/stock-inventory-template" });
    }
    expect(readBookHash("")).toEqual({ tab: "call", from: undefined });
    expect(readBookHash("#tab=quote&from=<script>")).toEqual({ tab: "quote", from: undefined });
  });

  it("says three different things each free file cannot do, in every language", () => {
    for (const { slug } of getPublishedPages("templates")) {
      const seen = new Set<string>();
      for (const l of LOCALES) {
        const rows = templateLimits(slug, l);
        expect(rows.length, `${l} ${slug}`).toBe(3);
        for (const [cannot, can] of rows) {
          expect(cannot.length, cannot).toBeLessThanOrEqual(75);
          expect(can.length, can).toBeLessThanOrEqual(95);
          seen.add(cannot);
        }
      }
      expect(seen.size, slug).toBe(9);
    }
  });

  it("lets a booking carry a clean page name only", () => {
    const topic = bookingSchema.shape.topic;
    expect(topic.safeParse("templates/quote-template").success).toBe(true);
    expect(topic.safeParse(undefined).success).toBe(true);
    expect(topic.safeParse("x\nBcc: a@b.c").success).toBe(false);
  });
});
