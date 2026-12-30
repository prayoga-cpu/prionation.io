import { inflateRawSync } from "node:zlib";
import { describe, expect, it } from "vitest";
import { BRIEF_TEXT, briefBlocks, briefFileName, briefPlainText, filledParts } from "@/lib/content/brief";
import { CRM_EXAMPLE, crmCost } from "@/lib/content/crm-cost";
import { buildDocx } from "@/lib/content/docx";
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
