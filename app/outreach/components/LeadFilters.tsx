"use client";

import { useEffect, useRef, useState } from "react";
import { btnGhostCls, inputCls } from "./ui";

export type FilterDef = { key: string; label: string; blank: string; options: readonly string[] };

const selectCls = `${inputCls} [color-scheme:dark]`;

/**
 * The search, sort and filter bar of the Leads table. Only search and sort show
 * at first; "+ Filter" adds a filter (client, audience, market…) and its ✕
 * takes it away again. A filter that is already in use stays visible.
 */
export function LeadFilters({
  filters, values, q, sort, sorts, hidden = {},
}: {
  filters: FilterDef[];
  values: Record<string, string | undefined>;
  q?: string;
  sort: string;
  sorts: readonly string[];
  hidden?: Record<string, string>;
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string[]>(() => filters.filter((f) => values[f.key]).map((f) => f.key));
  const [menuOpen, setMenuOpen] = useState(false);
  // Chosen but not applied yet: a select the person has just added is blank until they pick a value.
  const [focusKey, setFocusKey] = useState<string | null>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const away = (e: MouseEvent) => { if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); };
    document.addEventListener("mousedown", away);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", away); document.removeEventListener("keydown", esc); };
  }, [menuOpen]);

  useEffect(() => {
    if (!focusKey) return;
    formRef.current?.querySelector<HTMLSelectElement>(`select[name="${focusKey}"]`)?.focus();
  }, [focusKey]);

  const submit = () => formRef.current?.requestSubmit();
  const available = filters.filter((f) => !active.includes(f.key));

  return (
    <form ref={formRef} method="get" className="mb-4 space-y-3">
      {Object.entries(hidden).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
      <div className="grid grid-cols-[1fr_auto] gap-3 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_auto]">
        <input name="q" type="search" defaultValue={q} placeholder="Search any keyword…" aria-label="Search leads" className={`${inputCls} col-span-2 md:col-span-1`} />
        <select name="sort" defaultValue={sort} aria-label="Sort by" onChange={submit} className={selectCls}>
          {sorts.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <button type="submit" className={btnGhostCls}>Apply</button>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {filters.filter((f) => active.includes(f.key)).map((f) => (
          <div key={f.key} className="flex items-stretch gap-1.5">
            <select name={f.key} defaultValue={values[f.key] ?? ""} aria-label={f.label} onChange={submit} className={`${selectCls} !w-auto min-w-[140px]`}>
              <option value="">{f.blank}</option>
              {f.options.map((o) => <option key={o} value={o}>{o}</option>)}
            </select>
            <button
              type="button"
              aria-label={`Remove the ${f.label} filter`}
              onClick={() => {
                setActive((a) => a.filter((k) => k !== f.key));
                if (values[f.key]) setTimeout(submit, 0); // it was filtering: show the full list again
              }}
              className="flex min-h-[44px] w-11 items-center justify-center rounded-lg border border-line text-[16px] text-muted hover:border-accent-30 hover:text-white sm:min-h-0 sm:w-9"
            >
              ✕
            </button>
          </div>
        ))}

        {available.length > 0 && (
          <div ref={menuRef} className="relative">
            <button type="button" aria-haspopup="menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((o) => !o)} className={btnGhostCls}>
              + Filter
            </button>
            {menuOpen && (
              <div role="menu" className="absolute left-0 top-full z-30 mt-2 min-w-[180px] overflow-hidden rounded-xl border border-line-soft bg-card-soft py-1 shadow-xl">
                {available.map((f) => (
                  <button
                    key={f.key}
                    type="button"
                    role="menuitem"
                    onClick={() => { setActive((a) => [...a, f.key]); setMenuOpen(false); setFocusKey(f.key); }}
                    className="flex min-h-[44px] w-full items-center px-4 text-left font-sans text-[14px] text-soft hover:bg-white/[0.05] hover:text-white sm:min-h-[36px] sm:text-[13px]"
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </form>
  );
}
