import { describe, expect, it } from "vitest";
import { parseAmount, quoteTotal } from "@/lib/content/erp-quote";

describe("ERP quote check", () => {
  it("reads amounts the way people type them in en, fr and id", () => {
    expect(parseAmount("")).toBeNull();
    expect(parseAmount("abc")).toBeNull();
    expect(parseAmount("80")).toBe(80);
    expect(parseAmount("69,30")).toBeCloseTo(69.3);
    expect(parseAmount("69.30")).toBeCloseTo(69.3);
    expect(parseAmount("1 500")).toBe(1500);
    expect(parseAmount("1.500")).toBe(1500);
    expect(parseAmount("137.500")).toBe(137500);
    expect(parseAmount("12 000,50")).toBeCloseTo(12000.5);
    expect(parseAmount("Rp 333.000")).toBe(333000);
  });

  it("adds three years of subscription, one-off items and yearly changes", () => {
    const r = quoteTotal({ subscription: "80", setup: "5000", data: "2000", training: "1000", connections: "3000", changes: "1500" }, 20);
    // 80 × 20 users × 36 months + 5000 + 2000 + 1000 + 3000 + 1500 × 3
    expect(r.total).toBe(57600 + 11000 + 4500);
    expect(r.missing).toEqual([]);
  });

  it("lists the items a quote leaves out instead of counting them as zero", () => {
    const r = quoteTotal({ subscription: "80", setup: "5000" }, 10);
    expect(r.total).toBe(80 * 10 * 36 + 5000);
    expect(r.missing).toEqual(["data", "training", "connections", "changes"]);
  });
});
