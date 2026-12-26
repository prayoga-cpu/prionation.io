// Pure arithmetic of the "Compare two ERP quotes" calculator on the ERP cost
// guide (components/content/widgets/ErpQuoteCheck.tsx). Kept apart from the
// component so it can be tested without loading the router.

export type ItemKey = "subscription" | "setup" | "data" | "training" | "connections" | "changes";
export const ITEMS: { key: ItemKey; kind: "perUserMonth" | "once" | "perYear" }[] = [
  { key: "subscription", kind: "perUserMonth" },
  { key: "setup", kind: "once" },
  { key: "data", kind: "once" },
  { key: "training", kind: "once" },
  { key: "connections", kind: "once" },
  { key: "changes", kind: "perYear" },
];
const YEARS = 3;

// Accepts "1 500", "1.500", "137.500", "69,30", "69.30". A separator followed by
// one or two digits at the end is a decimal mark; any other is grouping.
export function parseAmount(raw: string): number | null {
  const t = raw.replace(/[\s\u00a0\u202f]/g, "");
  if (!t) return null;
  const m = t.match(/^(.*?)[.,](\d{1,2})$/);
  const intPart = (m ? m[1] : t).replace(/\D/g, "");
  const dec = m ? m[2] : "";
  if (!intPart && !dec) return null;
  return Number(intPart || "0") + (dec ? Number(`0.${dec}`) : 0);
}

export type Quote = Partial<Record<ItemKey, string>>;

export function quoteTotal(q: Quote, users: number): { total: number; missing: ItemKey[] } {
  let total = 0;
  const missing: ItemKey[] = [];
  for (const { key, kind } of ITEMS) {
    const v = parseAmount(q[key] ?? "");
    if (v === null) {
      missing.push(key);
      continue;
    }
    total += kind === "perUserMonth" ? v * users * 12 * YEARS : kind === "perYear" ? v * YEARS : v;
  }
  return { total, missing };
}
