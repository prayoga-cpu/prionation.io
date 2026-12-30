// Rules behind the "When does it apply to you?" check on /guides/e-invoicing-2027
// (components/content/widgets/EInvoicingCheck.tsx). Dates read on 2026-12-30 on
// service-public.gouv.fr and impots.gouv.fr (France) and ihk.de (Germany): the
// pages listed in lib/content/sources.ts. Update both together.

export type Country = "fr" | "de" | "other";
export type Size = "small" | "large"; // FR: SME and micro / larger. DE: up to / above €800,000 turnover
export type Customers = "business" | "other" | "both"; // businesses in the same country / consumers or abroad

export type Finding =
  | "notConcerned"
  | "frReceive"
  | "frIssueSmall"
  | "frIssueLarge"
  | "frReportSmall"
  | "frReportLarge"
  | "deReceive"
  | "deIssueLarge"
  | "deIssueSmall"
  | "deNotCovered";

export function eInvoicingFindings(country: Country, size: Size, customers: Customers): Finding[] {
  if (country === "other") return ["notConcerned"];
  const domestic = customers !== "other";
  const elsewhere = customers !== "business";
  const small = size === "small";
  const out: Finding[] = [];
  if (country === "fr") {
    if (domestic) out.push(small ? "frIssueSmall" : "frIssueLarge");
    if (elsewhere) out.push(small ? "frReportSmall" : "frReportLarge");
    out.push("frReceive");
    return out;
  }
  if (domestic) out.push(small ? "deIssueSmall" : "deIssueLarge");
  if (elsewhere) out.push("deNotCovered");
  out.push("deReceive");
  return out;
}
