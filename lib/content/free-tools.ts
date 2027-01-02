import { parseAmount } from "./erp-quote";

// Arithmetic of the three free online tools under /frameworks. Each one is free,
// needs no email and saves nothing. Each also has a fixed size: past it, the
// matching Excel file holds more, and a system of your own has no such limit
// (components/content/widgets/ToolLimit.tsx says so when the limit is reached).

export const PRICE_LIMIT = 5;
export const TASK_LIMIT = 5;
export const CRITERIA_LIMIT = 8;
export const VENDORS = 3;

const num = (raw: string) => parseAmount(raw) ?? 0;

// ── Selling price ──
export type PriceSettings = { hour: string; overheads: string; hours: string; margin: string };
export type Product = { name: string; materials: string; minutes: string; price: string };
export type PriceStatus = "none" | "loss" | "low" | "ok";

/** Cost of one hour of work with its share of overheads. */
export function hourWithOverheads(s: PriceSettings): number {
  const hours = num(s.hours);
  return num(s.hour) + (hours > 0 ? num(s.overheads) / hours : 0);
}

export function priceOf(p: Product, s: PriceSettings): { cost: number; charge: number | null; margin: number | null; status: PriceStatus } | null {
  if (parseAmount(p.materials) === null && parseAmount(p.minutes) === null) return null;
  const cost = num(p.materials) + (num(p.minutes) / 60) * hourWithOverheads(s);
  const wanted = num(s.margin) / 100;
  const today = num(p.price);
  const margin = today > 0 ? (today - cost) / today : null;
  return {
    cost,
    charge: wanted < 1 ? cost / (1 - wanted) : null,
    margin,
    status: margin === null ? "none" : margin < 0 ? "loss" : margin < wanted - 0.005 ? "low" : "ok",
  };
}

// ── Manual work ──
export type Task = { name: string; people: string; hours: string };
export type WorkSettings = { hour: string; weeks: string; share: string; quote: string };

export function manualWork(tasks: Task[], s: WorkSettings) {
  const rows = tasks.map((t) => num(t.people) * num(t.hours) * num(s.weeks));
  const hours = rows.reduce((a, b) => a + b, 0);
  const cost = hours * num(s.hour);
  const saved = cost * Math.min(num(s.share), 100) / 100;
  const quote = num(s.quote);
  return {
    hours,
    cost,
    saved,
    costs: rows.map((h) => h * num(s.hour)),
    paybackMonths: quote > 0 && saved > 0 ? (quote / saved) * 12 : null,
  };
}

// ── Software comparison ──
export type Importance = 1 | 2 | 3; // nice to have, important, must have
export type Criterion = { label: string; importance: Importance; scores: (number | null)[] };

/** Share of the possible points per vendor, and the must-haves it misses (under 3 out of 5). */
export function compareVendors(criteria: Criterion[]): { score: number | null; missed: string[] }[] {
  return Array.from({ length: VENDORS }, (_, v) => {
    const scored = criteria.filter((c) => c.scores[v] !== null);
    const max = scored.reduce((a, c) => a + c.importance * 5, 0);
    const got = scored.reduce((a, c) => a + c.importance * (c.scores[v] ?? 0), 0);
    return {
      score: max > 0 ? got / max : null,
      missed: scored.filter((c) => c.importance === 3 && (c.scores[v] ?? 0) < 3).map((c) => c.label),
    };
  });
}

/** Index of the best vendor that misses no must-have; null if none, or on a tie. */
export function bestVendor(results: { score: number | null; missed: string[] }[]): number | null {
  const left = results.map((r, i) => ({ ...r, i })).filter((r) => r.score !== null && r.missed.length === 0);
  left.sort((a, b) => b.score! - a.score!);
  if (left.length === 0 || (left.length > 1 && Math.abs(left[0].score! - left[1].score!) < 0.005)) return null;
  return left[0].i;
}
