import { describe, expect, it } from "vitest";
import { SKU_LIMIT, formatCurrency, invoiceHtml, invoiceTotals, reorder, shortCodes, skus } from "@/lib/content/stock-tools";

describe("safety stock", () => {
  const coffee = { name: "", daily: "12", peak: "20", lead: "5", leadMax: "8", stock: "140" };

  it("matches the example on the page", () => {
    expect(reorder(coffee, "peak", "95")).toEqual({ safety: 100, point: 160, orderNow: true, days: null });
    expect(reorder({ name: "", daily: "4", peak: "7", lead: "10", leadMax: "14", stock: "150" }, "peak", "95")).toEqual({ safety: 58, point: 98, orderNow: false, days: 13 });
  });

  it("uses z, the deviation and the root of the delay", () => {
    expect(reorder({ ...coffee, peak: "4", stock: "" }, "service", "95")).toEqual({ safety: 15, point: 75, orderNow: false, days: null });
  });

  it("gives nothing for an empty or contradictory line", () => {
    expect(reorder({ ...coffee, daily: "" }, "peak", "95")).toBeNull();
    expect(reorder({ ...coffee, peak: "5" }, "peak", "95")).toBeNull();
    expect(reorder({ ...coffee, leadMax: "2" }, "peak", "95")).toBeNull();
  });
});

describe("SKU codes", () => {
  it("lengthens a code only where two would be the same", () => {
    expect(shortCodes(["Green", "Grey", "Blue"])).toEqual(["GREE", "GREY", "BLU"]);
    expect(shortCodes(["Vert", "Verveine"])).toEqual(["VERT", "VERV"]);
    expect(shortCodes(["Merah", "Merah Muda"])).toEqual(["MERAH", "MERAHM"]);
    expect(shortCodes(["Été", "S", "!!"])).toEqual(["ETE", "S", "X"]);
  });

  it("builds the examples on the pages", () => {
    expect(skus({ category: "Shirts", products: "Oxford", first: "Blue", second: "M" }, "-").rows[0].sku).toBe("SHI-OXF-BLU-M");
    expect(skus({ category: "Chemises", products: "Oxford", first: "Bleu", second: "M" }, "-").rows[0].sku).toBe("CHE-OXF-BLE-M");
    expect(skus({ category: "Kemeja", products: "Oxford", first: "Biru", second: "M" }, "-").rows[0].sku).toBe("KEM-OXF-BIR-M");
  });

  it("never repeats a code, and stops at the limit", () => {
    const many = (p: string, n: number) => Array.from({ length: n }, (_, i) => `${p}${i}`).join(",");
    const r = skus({ category: "", products: many("Product ", 10), first: many("Colour ", 9), second: "" }, "");
    expect(r.total).toBe(90);
    expect(r.rows).toHaveLength(SKU_LIMIT);
    expect(new Set(r.rows.map((x) => x.sku)).size).toBe(SKU_LIMIT);
    expect(skus({ category: "A", products: " , ", first: "x", second: "" }, "-").total).toBe(0);
    expect(skus({ category: "", products: "Tea, Tea", first: "", second: "" }, "-").total).toBe(1);
  });
});

describe("invoice", () => {
  const line = (quantity: string, price: string, tax: string) => ({ label: "x", quantity, price, tax });

  it("matches the example on the page", () => {
    const r = invoiceTotals([line("1", "180", "20"), line("3", "45", "20")], "GBP");
    expect([r.net, r.taxes, r.total]).toEqual([315, [{ rate: 20, amount: 63 }], 378]);
    expect(invoiceTotals([line("1", "1.500.000", "0"), line("3", "200.000", "0")], "IDR").total).toBe(2100000);
  });

  it("works out tax once per rate, to the cent", () => {
    const r = invoiceTotals([line("3", "0.35", "5,5"), line("1", "10", "20"), line("1", "0.10", "5.5")], "EUR");
    expect(r.taxes).toEqual([{ rate: 5.5, amount: 0.06 }, { rate: 20, amount: 2 }]);
    expect(r.total).toBe(13.21);
  });

  it("formats any currency, even a half-typed one", () => {
    expect(formatCurrency(378, "GBP", "en-GB")).toBe("£378.00");
    expect(formatCurrency(5, "E", "en-GB")).toBe("5.00");
  });

  it("escapes what is typed before it is printed", () => {
    const html = invoiceHtml({ lang: "en", heading: "Invoice", number: "1", numberLabel: "No.", seller: "<img src=x onerror=alert(1)>", customer: "A & B", customerLabel: "To", notes: "", dates: [["Date", ""]], columns: ["a", "b", "c", "d", "e"], rows: [["<b>", "1", "2", "3", "4"]], totals: [["Total", "1"]] });
    expect(html).not.toMatch(/<img|<b>/);
    expect(html).toContain("A &amp; B");
    expect(html).not.toContain("Date");
  });
});
