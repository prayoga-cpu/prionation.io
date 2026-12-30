// Pure arithmetic of the "CRM: buy or build over three years" calculator on
// /systems/custom-crm (components/content/widgets/CrmCostCheck.tsx).
import { parseAmount } from "./erp-quote";

export const CRM_FIELDS = ["seats", "seatPrice", "setup", "hours", "hourCost", "build", "maintenance", "hosting"] as const;
export type CrmField = (typeof CRM_FIELDS)[number];
export type CrmInputs = Record<CrmField, string>;

// Starting values are prices other companies publish, read on 2026-12-30 and
// named beside the calculator: Salesforce Pro Suite ($100 per user per month) and
// the top of SolGuruz's range for a first custom version ($20,000, 20% a year of
// maintenance, hosting from $500 a month). Never our own prices.
export const CRM_EXAMPLE: CrmInputs = {
  seats: "10",
  seatPrice: "100",
  setup: "0",
  hours: "0",
  hourCost: "0",
  build: "20000",
  maintenance: "20",
  hosting: "500",
};

const MONTHS = 36;
const YEARS = 3;
const WEEKS = 52 * YEARS;

export type CrmResult = {
  buy: number;
  build: number;
  retyping: number; // part of `buy`: retyping that stays with a ready-made CRM
  // Users from which building costs no more; null when seats cost nothing.
  breakEvenSeats: number | null;
};

export function crmCost(input: CrmInputs): CrmResult {
  const n = (k: CrmField) => parseAmount(input[k]) ?? 0;
  const retyping = n("hours") * n("hourCost") * WEEKS;
  const fixedBuy = n("setup") + retyping;
  const buy = n("seats") * n("seatPrice") * MONTHS + fixedBuy;
  const build = n("build") * (1 + (n("maintenance") / 100) * YEARS) + n("hosting") * MONTHS;
  const perSeat = n("seatPrice") * MONTHS;
  const breakEvenSeats = perSeat > 0 ? Math.max(0, Math.ceil((build - fixedBuy) / perSeat)) : null;
  return { buy, build, retyping, breakEvenSeats };
}
