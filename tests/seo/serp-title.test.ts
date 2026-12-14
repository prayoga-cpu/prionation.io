import { describe, expect, it } from "vitest";
import { serpTitle } from "@/lib/seo/site";

describe("serpTitle", () => {
  it("keeps the brand on a title that fits", () => {
    const t = "Custom ERP for a small business · PRIONATION";
    expect(serpTitle(t)).toBe(t);
  });

  it("drops the brand suffix when the title is longer than 65 characters", () => {
    const base = "Fixed price or hourly for custom software: who pays for delays?";
    expect(serpTitle(`${base} · PRIONATION`)).toBe(base);
  });

  it("leaves a long title without the suffix untouched", () => {
    const t = "A title that is well over sixty-five characters long but has no brand";
    expect(serpTitle(t)).toBe(t);
  });
});
