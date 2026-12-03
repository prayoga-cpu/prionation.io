import type { ReactNode } from "react";

// Small shared pieces of the Outreach pages, so every table, field and badge
// looks the same.

export const inputCls =
  // 16px on a phone: below that, iOS Safari zooms the page in when a field is focused.
  "w-full bg-transparent border border-line rounded-lg px-3 py-2.5 sm:py-2 min-h-[44px] sm:min-h-0 text-[16px] sm:text-[14px] text-white placeholder:text-muted outline-none focus:border-accent transition-colors";
export const btnCls =
  "inline-flex items-center justify-center gap-1.5 font-sans font-semibold text-[14px] sm:text-[13px] text-bg bg-white rounded-full px-5 sm:px-4 py-2 min-h-[44px] sm:min-h-0 hover:opacity-90 transition-opacity disabled:opacity-40 cursor-pointer";
export const btnGhostCls =
  "inline-flex items-center justify-center gap-1.5 font-sans text-[14px] sm:text-[13px] text-soft border border-line rounded-full px-5 sm:px-4 py-2 min-h-[44px] sm:min-h-0 hover:border-accent-30 hover:text-white transition-colors disabled:opacity-40 cursor-pointer";
export const thCls = "text-left font-pixel text-[8px] tracking-[0.1em] uppercase text-muted font-normal px-3 py-3 whitespace-nowrap";
export const tdCls = "px-3 py-3 text-[13px] text-soft align-top";
/** A table that becomes one card per row on a phone (see .stack in globals.css). Give every cell a data-label. */
export const stackCls = "stack w-full border-collapse";
export const tableWrapCls = "stack-wrap overflow-x-auto rounded-2xl border border-line";
/** Checkbox sized for a finger. */
export const checkCls = "h-5 w-5 shrink-0 accent-[#5865f2]";

/** 12px of padding on a phone, as in the feed apps people use daily; 20px from 640px up. */
export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-line bg-card p-3 sm:p-5 ${className}`}>{children}</div>;
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="font-pixel text-[8px] leading-[1.5] tracking-[0.1em] uppercase text-muted">{children}</p>;
}

export function Field({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="font-pixel text-[8px] leading-[1.5] tracking-[0.1em] uppercase text-muted">{label}</span>
      {children}
      {hint && <span className="text-[12px] text-muted">{hint}</span>}
    </label>
  );
}

export function Select({
  name, options, defaultValue = "", blank,
}: { name: string; options: readonly string[]; defaultValue?: string; blank?: string }) {
  return (
    <select name={name} defaultValue={defaultValue} className={`${inputCls} [color-scheme:dark]`}>
      {blank !== undefined && <option value="">{blank}</option>}
      {options.map((o) => (
        <option key={o} value={o}>{o}</option>
      ))}
    </select>
  );
}

const TONE: Record<string, string> = {
  good: "text-[#7ee2a8] border-[#7ee2a8]/30",
  warn: "text-[#f5c26b] border-[#f5c26b]/30",
  bad: "text-[#ff8f8f] border-[#ff8f8f]/30",
  plain: "text-soft border-line",
  accent: "text-accent border-accent/40",
};

export function Badge({ children, tone = "plain" }: { children: ReactNode; tone?: keyof typeof TONE }) {
  return (
    <span className={`inline-block max-w-full rounded-full border px-2 py-0.5 text-[12px] sm:text-[11px] break-words sm:whitespace-nowrap ${TONE[tone]}`}>{children}</span>
  );
}

export function outcomeTone(outcome: string): keyof typeof TONE {
  if (outcome === "Not interested") return "bad";
  if (outcome === "Replied") return "accent";
  if (outcome === "Contacted") return "warn";
  if (!outcome || outcome === "Not contacted") return "plain";
  return "good";
}

export function Notice({ text, tone = "plain" }: { text?: string; tone?: "plain" | "bad" }) {
  if (!text) return null;
  return (
    <p role="status" className={`mb-6 rounded-xl border px-4 py-3 text-[13px] ${tone === "bad" ? "border-[#ff8f8f]/40 text-[#ff8f8f]" : "border-accent/40 text-white"}`}>
      {text}
    </p>
  );
}

export function PageTitle({ title, sub, children }: { title: string; sub?: string; children?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3 sm:gap-4 pt-5 pb-4 sm:pt-8 sm:pb-6">
      <div>
        <h1 className="font-sans font-extrabold text-[20px] sm:text-[30px] tracking-[-0.02em] leading-[1.1]">{title}</h1>
        {sub && <p className="mt-2 max-w-[70ch] text-soft text-[14px] leading-[1.6]">{sub}</p>}
      </div>
      {children}
    </div>
  );
}

export const pct = (n: number | null) => (n === null ? "–" : `${(n * 100).toFixed(1)}%`);
