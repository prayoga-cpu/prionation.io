import { describe, expect, it } from "vitest";
import {
  FOLLOWUP_DAYS,
  buildFollowups,
  followupLocale,
  readUnsubscribe,
  unsubscribeUrl,
} from "@/lib/notify/followup-content";
import { getPublishedPages } from "@/lib/content/pages";

const SECRET = "test-secret";
const ID_A = "49a3999c-0ce1-4ea6-ab68-afcd6dc2e794";
const ID_B = "5b1d2c3e-1111-4222-8333-444455556666";

describe("follow-up emails", () => {
  const stop = ["https://stop/1", "https://stop/2", "https://stop/3"];

  it.each(["en", "fr", "id"] as const)("builds three emails in %s, each with its stop link", (locale) => {
    const emails = buildFollowups({ name: "Marie", company: "Acme" }, locale, stop);
    expect(emails.map((e) => e.day)).toEqual([...FOLLOWUP_DAYS]);
    emails.forEach((e, i) => {
      expect(e.subject.length).toBeGreaterThan(10);
      expect(e.html).toContain(stop[i]);
      expect(e.text).toContain(stop[i]);
      expect(e.text).toContain("Marie");
      // Links stay in the reader's language.
      expect(e.html).toContain(`https://www.prionation.io/${locale}`);
    });
  });

  it("escapes what the visitor typed", () => {
    const [first] = buildFollowups({ name: "<script>x</script>", company: "A&B" }, "en", stop);
    expect(first.html).not.toContain("<script>");
    expect(first.html).toContain("&lt;script&gt;");
    expect(first.html).toContain("A&amp;B");
  });

  it("only links to a guide that is published", () => {
    const slugs = getPublishedPages("guides").map((p) => p.slug);
    expect(slugs).toContain("custom-operations-system-cost");
  });

  it("states only the public price", () => {
    for (const locale of ["en", "fr", "id"] as const) {
      const all = buildFollowups({ name: "M", company: "A" }, locale, stop).map((e) => e.text).join("\n");
      const amounts = all.match(/€\s?\d[\d.,]*|\d[\d.,]*\s?€/g) ?? [];
      expect(amounts.length).toBeGreaterThan(0);
      for (const a of amounts) expect(a.replace(/[^\d]/g, "")).toBe("300");
    }
  });

  it("falls back to English for an unknown language", () => {
    expect(followupLocale("de")).toBe("en");
    expect(followupLocale(undefined)).toBe("en");
    expect(followupLocale("fr")).toBe("fr");
  });
});

describe("stop link", () => {
  const read = (url: string, secret = SECRET) => readUnsubscribe(new URL(url).searchParams, secret);

  it("round-trips the ids it was signed with", () => {
    expect(read(unsubscribeUrl([ID_A, ID_B], "fr", SECRET))).toEqual([ID_A, ID_B]);
    expect(read(unsubscribeUrl([], "en", SECRET))).toEqual([]);
  });

  it("refuses a changed id, a wrong signature or another key", () => {
    const url = unsubscribeUrl([ID_A], "en", SECRET);
    expect(read(url.replace(ID_A, ID_B))).toBeNull();
    expect(read(url.replace(/s=[0-9a-f]{4}/, "s=0000"))).toBeNull();
    expect(read(url, "other-secret")).toBeNull();
    expect(read("https://www.prionation.io/api/unsubscribe?i=not-an-id&s=abc")).toBeNull();
    expect(read("https://www.prionation.io/api/unsubscribe")).toBeNull();
  });
});
