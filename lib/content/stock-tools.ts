import { parseAmount } from "./erp-quote";

// Arithmetic of the three tools added in v3.40.0: safety stock, SKU codes and the
// invoice maker. Same rule as free-tools.ts: free, no email, nothing saved, and
// a fixed size that the page states.

export const STOCK_LIMIT = 5;
export const SKU_LIMIT = 50;
export const INVOICE_LINES = 10;

const num = (raw: string) => Math.max(0, parseAmount(raw) ?? 0);

// ── Safety stock and reorder point ──
export type StockMode = "peak" | "service";
/** Share of restocks that arrive before the shelf is empty → z of the normal law. */
export const SERVICE = { "90": 1.28, "95": 1.65, "98": 2.05, "99": 2.33 } as const;
export type ServiceLevel = keyof typeof SERVICE;
export type StockItem = { name: string; daily: string; peak: string; lead: string; leadMax: string; stock: string };

/** "peak": peak × longest delay − average × usual delay. "service": z × deviation × √delay. */
export function reorder(item: StockItem, mode: StockMode, level: ServiceLevel) {
  const daily = num(item.daily);
  const lead = num(item.lead);
  if (daily === 0 || lead === 0) return null;
  const during = daily * lead;
  const raw = mode === "peak" ? num(item.peak) * num(item.leadMax) - during : SERVICE[level] * num(item.peak) * Math.sqrt(lead);
  // A peak under the average, or a longest delay under the usual one, is a typing slip.
  if (mode === "peak" && (num(item.peak) < daily || num(item.leadMax) < lead)) return null;
  const safety = Math.ceil(raw - 1e-9);
  const point = Math.ceil(during + safety - 1e-9);
  const stock = parseAmount(item.stock);
  return { safety, point, orderNow: stock !== null && stock <= point, days: stock === null || stock <= point ? null : Math.floor((stock - point) / daily) };
}

// ── SKU codes ──
const plain = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase().replace(/[^A-Z0-9 ]+/g, " ").trim();
export const splitList = (s: string) => [...new Set(s.split(/[,;\n]/).map((x) => x.trim()).filter(Boolean))];

/** A short code per word, longer only where two would be the same: GREEN, GREY → GREE, GREY. */
export function shortCodes(words: string[], size = 3): string[] {
  const clean = words.map((x) => plain(x).replace(/ /g, "") || "X");
  const out: string[] = [];
  clean.forEach((word, i) => {
    let n = size;
    while (n < word.length && clean.some((other, j) => j !== i && other.slice(0, n) === word.slice(0, n))) n++;
    let code = word.slice(0, n);
    for (let k = 2; out.includes(code); k++) code = `${word.slice(0, n)}${k}`;
    out.push(code);
  });
  return out;
}

export type SkuInput = { category: string; products: string; first: string; second: string };

/** Every product × first option × second option, cut at SKU_LIMIT. */
export function skus(input: SkuInput, separator: string): { total: number; rows: { sku: string; label: string }[] } {
  const lists = [input.products, input.first, input.second].map(splitList);
  if (lists[0].length === 0) return { total: 0, rows: [] };
  const category = shortCodes(splitList(input.category).slice(0, 1));
  const parts = lists.map((list) => (list.length ? shortCodes(list).map((code, i) => ({ code, label: list[i] })) : [null]));
  const rows: { sku: string; label: string }[] = [];
  for (const a of parts[0]) for (const b of parts[1]) for (const c of parts[2]) {
    const used = [a, b, c].filter((x) => x !== null);
    rows.push({ sku: [...category, ...used.map((x) => x.code)].join(separator), label: used.map((x) => x.label).join(", ") });
  }
  return { total: rows.length, rows: rows.slice(0, SKU_LIMIT) };
}

// ── Invoice ──
export type InvoiceLine = { label: string; quantity: string; price: string; tax: string };
const digitsOf = (currency: string) => (["IDR", "JPY", "KRW", "VND"].includes(currency) ? 0 : 2);
const round = (n: number, digits: number) => Math.round((n + Number.EPSILON) * 10 ** digits) / 10 ** digits;

/** Lines are rounded first, then the tax of each rate once: what an accountant adds up. */
export function invoiceTotals(lines: InvoiceLine[], currency: string) {
  const digits = digitsOf(currency);
  const amounts = lines.map((l) => round(num(l.quantity) * num(l.price), digits));
  const rates = new Map<number, number>();
  lines.forEach((l, i) => rates.set(num(l.tax), (rates.get(num(l.tax)) ?? 0) + amounts[i]));
  const taxes = [...rates].filter(([rate, base]) => rate > 0 && base > 0).sort((a, b) => a[0] - b[0]).map(([rate, base]) => ({ rate, amount: round((base * rate) / 100, digits) }));
  const net = round(amounts.reduce((a, b) => a + b, 0), digits);
  return { amounts, net, taxes, total: round(net + taxes.reduce((a, t) => a + t.amount, 0), digits) };
}

export function formatCurrency(n: number, currency: string, locale: string): string {
  const digits = digitsOf(currency);
  const options = { minimumFractionDigits: digits, maximumFractionDigits: digits };
  if (!/^[A-Z]{3}$/.test(currency)) return new Intl.NumberFormat(locale, options).format(n);
  return new Intl.NumberFormat(locale, { ...options, style: "currency", currency }).format(n);
}

export type InvoiceDoc = {
  lang: string; heading: string; number: string; seller: string; customer: string; notes: string;
  dates: [string, string][]; customerLabel: string; numberLabel: string;
  columns: [string, string, string, string, string];
  rows: [string, string, string, string, string][];
  totals: [string, string][];
};
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

/** The page the browser prints. Everything typed is escaped. */
export function invoiceHtml(d: InvoiceDoc): string {
  const cells = (tag: string, row: string[]) => row.map((c, i) => `<${tag}${i ? ' class="n"' : ""}>${esc(c)}</${tag}>`).join("");
  return `<!doctype html><html lang="${esc(d.lang)}"><head><meta charset="utf-8"><title>${esc(`${d.heading} ${d.number}`.trim())}</title><style>
@page{size:A4;margin:16mm}*{box-sizing:border-box}body{font:10.5pt/1.5 "Helvetica Neue",Arial,sans-serif;color:#111;margin:0}
h1{font-size:22pt;margin:0 0 2mm}.top,.mid{display:flex;justify-content:space-between;gap:10mm}.mid{margin:10mm 0 8mm}.pre{white-space:pre-line;overflow-wrap:anywhere}
.k{color:#666;font-size:9pt}table{width:100%;border-collapse:collapse}th,td{padding:2mm 1.5mm;border-bottom:.25mm solid #ccc;text-align:left;vertical-align:top;overflow-wrap:anywhere}th{font-size:9pt;color:#666;font-weight:600}
.n{text-align:right;white-space:nowrap}tr{break-inside:avoid}.sum{width:75mm;margin:6mm 0 0 auto}.sum td{border:0;padding:1mm 1.5mm}.sum tr:last-child td{font-weight:700;font-size:12.5pt;border-top:.4mm solid #111}
.notes{margin-top:12mm;color:#333}</style></head><body>
<div class="top"><div class="pre">${esc(d.seller)}</div><div><h1>${esc(d.heading)}</h1>${d.number ? `<div><span class="k">${esc(d.numberLabel)}</span> ${esc(d.number)}</div>` : ""}${d.dates.filter(([, v]) => v).map(([k, v]) => `<div><span class="k">${esc(k)}</span> ${esc(v)}</div>`).join("")}</div></div>
<div class="mid"><div><div class="k">${esc(d.customerLabel)}</div><div class="pre">${esc(d.customer)}</div></div></div>
<table><thead><tr>${cells("th", d.columns)}</tr></thead><tbody>${d.rows.map((r) => `<tr>${cells("td", r)}</tr>`).join("")}</tbody></table>
<table class="sum">${d.totals.map(([k, v]) => `<tr><td>${esc(k)}</td><td class="n">${esc(v)}</td></tr>`).join("")}</table>
${d.notes ? `<div class="notes pre">${esc(d.notes)}</div>` : ""}</body></html>`;
}
