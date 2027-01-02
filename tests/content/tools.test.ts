import { inflateRawSync } from "node:zlib";
import { describe, expect, it } from "vitest";
import { BRIEF_TEXT, briefBlocks, briefFileName, briefPlainText, filledParts } from "@/lib/content/brief";
import { CRM_EXAMPLE, crmCost } from "@/lib/content/crm-cost";
import { buildDocx } from "@/lib/content/docx";
import { bestVendor, compareVendors, hourWithOverheads, manualWork, priceOf, type Criterion } from "@/lib/content/free-tools";
import { eInvoicingFindings } from "@/lib/content/e-invoicing";

describe("CRM: buy or build", () => {
  it("adds up three years of each on the published example", () => {
    const r = crmCost(CRM_EXAMPLE);
    expect(r.buy).toBe(10 * 100 * 36);
    expect(r.build).toBe(20000 + 20000 * 0.2 * 3 + 500 * 36);
    expect(r.breakEvenSeats).toBe(14); // 50,000 / 3,600 = 13.9
  });

  it("counts retyping that a ready-made CRM leaves in place", () => {
    const r = crmCost({ ...CRM_EXAMPLE, hours: "5", hourCost: "20" });
    expect(r.retyping).toBe(5 * 20 * 156);
    expect(r.buy).toBe(36000 + 15600);
    expect(r.breakEvenSeats).toBe(10);
  });

  it("does not invent a break-even when seats are free or boxes are empty", () => {
    const empty = { seats: "", seatPrice: "", setup: "", hours: "", hourCost: "", build: "", maintenance: "", hosting: "" };
    expect(crmCost(empty)).toEqual({ buy: 0, build: 0, retyping: 0, breakEvenSeats: null });
  });
});

describe("e-invoicing check", () => {
  it("gives the French and German dates by size and customer", () => {
    expect(eInvoicingFindings("fr", "small", "business")).toEqual(["frIssueSmall", "frReceive"]);
    expect(eInvoicingFindings("fr", "large", "both")).toEqual(["frIssueLarge", "frReportLarge", "frReceive"]);
    expect(eInvoicingFindings("fr", "small", "other")).toEqual(["frReportSmall", "frReceive"]);
    expect(eInvoicingFindings("de", "large", "business")).toEqual(["deIssueLarge", "deReceive"]);
    expect(eInvoicingFindings("de", "small", "other")).toEqual(["deNotCovered", "deReceive"]);
    expect(eInvoicingFindings("other", "small", "both")).toEqual(["notConcerned"]);
  });
});

// Reads the central directory, as Word does.
function unzip(buf: Buffer) {
  const end = buf.lastIndexOf(Buffer.from([0x50, 0x4b, 5, 6]));
  let at = buf.readUInt32LE(end + 16);
  const files: Record<string, string> = {};
  for (let i = 0; i < buf.readUInt16LE(end + 10); i++) {
    const [method, size, nameLen, local] = [buf.readUInt16LE(at + 10), buf.readUInt32LE(at + 20), buf.readUInt16LE(at + 28), buf.readUInt32LE(at + 42)];
    const name = buf.toString("utf8", at + 46, at + 46 + nameLen);
    const start = local + 30 + buf.readUInt16LE(local + 26) + buf.readUInt16LE(local + 28);
    const raw = buf.subarray(start, start + size);
    files[name] = (method ? inflateRawSync(raw) : raw).toString("utf8");
    at += 46 + nameLen;
  }
  return files;
}

describe("brief builder", () => {
  const t = BRIEF_TEXT.fr;
  const brief = { business: "Boulangerie Été & Fils", job: "Prix < 5 € & « rapide »\nDeuxième ligne\u0007", data: "   " };

  it("marks the parts left empty", () => {
    expect(filledParts(brief)).toBe(1);
    expect(briefPlainText(brief, t)).toContain("[À compléter]");
    expect(briefFileName(brief, t)).toBe("cahier-des-charges-logiciel-boulangerie-ete-fils.docx");
    expect(briefFileName({}, BRIEF_TEXT.en)).toBe("software-brief.docx");
  });

  it("builds a Word file with escaped, valid text", () => {
    const files = unzip(Buffer.from(buildDocx(briefBlocks(brief, t))));
    expect(Object.keys(files)).toContain("[Content_Types].xml");
    const doc = files["word/document.xml"];
    expect(doc).toContain("Prix &lt; 5 € &amp; « rapide »");
    expect(doc).toContain("<w:br/>");
    expect(doc).not.toContain("\u0007");
    expect(doc).toContain("Boulangerie Été &amp; Fils");
  });
});

describe("selling price calculator", () => {
  const settings = { hour: "22", overheads: "3200", hours: "320", margin: "35" };

  it("gives the same cost as the Excel file for the picture frame", () => {
    expect(hourWithOverheads(settings)).toBe(32);
    const r = priceOf({ name: "", materials: "6", minutes: "25", price: "18" }, settings)!;
    expect(r.cost).toBeCloseTo(19.33, 2);
    expect(r.charge).toBeCloseTo(29.74, 2);
    expect(r.status).toBe("loss");
  });

  it("matches the rupiah example quoted on the Indonesian page", () => {
    const r = priceOf({ name: "", materials: "30.000", minutes: "25", price: "90.000" }, { hour: "110.000", overheads: "16.000.000", hours: "320", margin: "35" })!;
    expect(Math.round(r.cost)).toBe(96667);
  });

  it("stays quiet on empty lines, no price and impossible margins", () => {
    expect(priceOf({ name: "x", materials: "", minutes: "", price: "9" }, settings)).toBeNull();
    expect(priceOf({ name: "x", materials: "5", minutes: "", price: "" }, settings)).toMatchObject({ cost: 5, margin: null, status: "none" });
    expect(priceOf({ name: "x", materials: "5", minutes: "", price: "9" }, { ...settings, margin: "100" })!.charge).toBeNull();
    expect(hourWithOverheads({ ...settings, hours: "" })).toBe(22);
  });
});

describe("manual work calculator", () => {
  const tasks = [{ name: "", people: "2", hours: "4" }, { name: "", people: "1", hours: "3" }, { name: "", people: "1", hours: "2" }];

  it("adds up the example quoted on the page", () => {
    const r = manualWork(tasks, { hour: "25", weeks: "46", share: "50", quote: "" });
    expect([r.hours, r.cost, r.saved, r.paybackMonths]).toEqual([598, 14950, 7475, null]);
    expect(manualWork(tasks, { hour: "40.000", weeks: "48", share: "50", quote: "" }).cost).toBe(24960000);
  });

  it("gives a payback only when there is a saving, and never saves over 100%", () => {
    expect(manualWork(tasks, { hour: "25", weeks: "46", share: "50", quote: "7475" }).paybackMonths).toBe(12);
    expect(manualWork(tasks, { hour: "25", weeks: "46", share: "0", quote: "7475" }).paybackMonths).toBeNull();
    expect(manualWork(tasks, { hour: "25", weeks: "46", share: "300", quote: "" }).saved).toBe(14950);
  });
});

describe("software comparison", () => {
  const c = (importance: 1 | 2 | 3, scores: (number | null)[], label = "x"): Criterion => ({ label, importance, scores });

  it("rules out a product under 3 on a must-have, whatever its total", () => {
    const r = compareVendors([c(3, [4, 1, 3], "export"), c(2, [3, 5, 3])]);
    expect(r[1].missed).toEqual(["export"]);
    expect(r[0].score).toBeCloseTo((12 + 6) / 25);
    expect(bestVendor(r)).toBe(0);
  });

  it("names no winner on a tie, when all are out, or with nothing scored", () => {
    expect(bestVendor(compareVendors([c(2, [4, 4, 1])]))).toBeNull();
    expect(bestVendor(compareVendors([c(3, [1, 2, 0])]))).toBeNull();
    expect(bestVendor(compareVendors([c(2, [null, null, null])]))).toBeNull();
  });
});
