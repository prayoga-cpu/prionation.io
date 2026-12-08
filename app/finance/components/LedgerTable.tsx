"use client";

import { useMemo } from "react";
import { useRemembered } from "@/hooks/useRemembered";
import { formatDate } from "@/lib/finance/format";
import type { Transaction } from "@/lib/finance/notion/types";
import { useCurrency } from "./CurrencyContext";
import { ExpandableText } from "./ExpandableText";

type SortKey = "date" | "amountEur" | "name";
const isSortKey = (v: string) => v === "date" || v === "amountEur" || v === "name";

export function LedgerTable({ transactions }: { transactions: Transaction[] }) {
  const { currency, format } = useCurrency();
  // Search, type and sort are kept in the browser: a reload shows the ledger as it was left.
  const [query, setQuery] = useRemembered<string>("finance:ledger:q", "");
  const [savedType, setTypeFilter] = useRemembered<string>("finance:ledger:type", "all");
  const [sortKey, setSortKey] = useRemembered<SortKey>("finance:ledger:sort", "date", isSortKey);
  const [sortDesc, setSortDesc] = useRemembered<boolean>("finance:ledger:desc", true);

  const types = useMemo(
    () => ["all", ...new Set(transactions.map((t) => t.type).filter((v): v is string => !!v))],
    [transactions],
  );
  // A remembered type that the ledger no longer contains shows everything instead of nothing.
  const typeFilter = types.includes(savedType) ? savedType : "all";

  const rows = useMemo(() => {
    let filtered = transactions;
    if (typeFilter !== "all") filtered = filtered.filter((t) => t.type === typeFilter);
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      filtered = filtered.filter((t) => t.name.toLowerCase().includes(q));
    }
    const sorted = [...filtered].sort((a, b) => {
      let cmp = 0;
      if (sortKey === "date") cmp = (a.date ?? "").localeCompare(b.date ?? "");
      if (sortKey === "amountEur") cmp = (a.amountEur ?? 0) - (b.amountEur ?? 0);
      if (sortKey === "name") cmp = a.name.localeCompare(b.name);
      return sortDesc ? -cmp : cmp;
    });
    return sorted;
  }, [transactions, typeFilter, query, sortKey, sortDesc]);

  function toggleSort(key: SortKey) {
    if (key === sortKey) setSortDesc((d) => !d);
    else {
      setSortKey(key);
      setSortDesc(true);
    }
  }

  return (
    <div>
      <div className="flex flex-wrap gap-3 mb-4">
        <input
          type="text"
          placeholder="Search name…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 min-w-[140px] bg-card border border-line rounded-lg px-3 py-2 text-[16px] sm:text-[13px] font-sans text-white placeholder:text-muted focus:outline-none focus:border-accent-30"
        />
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="bg-card border border-line rounded-lg px-3 py-2 text-[16px] sm:text-[13px] font-sans text-white focus:outline-none focus:border-accent-30"
        >
          {types.map((t) => (
            <option key={t} value={t}>
              {t === "all" ? "All types" : t}
            </option>
          ))}
        </select>
        <div className="w-full sm:hidden flex items-center gap-2">
          <span className="font-pixel text-[8px] tracking-[0.1em] text-muted uppercase">Sort</span>
          {(["date", "amountEur", "name"] as const).map((key) => (
            <button
              key={key}
              onClick={() => toggleSort(key)}
              className={`font-sans text-[12px] min-h-8 px-3 py-1 rounded-full border transition-colors ${
                sortKey === key
                  ? "border-accent-30 text-accent bg-accent-10"
                  : "border-line text-muted hover:text-white"
              }`}
            >
              {key === "amountEur" ? "Amount" : key === "date" ? "Date" : "Name"}
              {sortKey === key ? (sortDesc ? " ↓" : " ↑") : ""}
            </button>
          ))}
        </div>
        <p className="font-sans text-[12px] text-muted self-center">
          {rows.length} of {transactions.length}
        </p>
      </div>

      {rows.length === 0 ? (
        <p className="font-sans text-[14px] sm:text-[13px] text-muted py-6 text-center">No matching transactions.</p>
      ) : (
        <>
          {/* Mobile: stacked cards */}
          <div className="sm:hidden space-y-2">
            {rows.map((t) => (
              <div key={t.id} className="bg-card-soft border border-line rounded-xl p-3 sm:p-3.5">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <p className="font-sans text-[14px] text-white leading-snug min-w-0">
                    <ExpandableText text={t.name} maxChars={30} />
                  </p>
                  <p className="font-sans text-[14px] text-white shrink-0 whitespace-nowrap">
                    {format(t.amountEur)}
                  </p>
                </div>
                <div className="flex items-center justify-between text-[12px] font-sans text-muted">
                  <span>
                    {formatDate(t.date)} · {t.type ?? "—"}
                    {t.category ? ` · ${t.category}` : ""}
                  </span>
                  {t.hasReceipt ? (
                    <span className="text-green-400">Receipt</span>
                  ) : (
                    <span className="text-red-400">No receipt</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Desktop: table */}
          <div className="hidden sm:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-line">
                  {(
                    [
                      ["name", "Name"],
                      ["date", "Date"],
                      ["type", "Type"],
                      ["status", "Status"],
                      ["category", "Category"],
                      ["amountEur", `Amount (${currency})`],
                      ["receipt", "Receipt"],
                    ] as const
                  ).map(([key, label]) => (
                    <th
                      key={key}
                      onClick={() =>
                        (key === "date" || key === "amountEur" || key === "name") && toggleSort(key)
                      }
                      className={`font-pixel text-[8px] tracking-[0.1em] text-muted uppercase pb-3 pr-4 whitespace-nowrap ${
                        key === "date" || key === "amountEur" || key === "name"
                          ? "cursor-pointer hover:text-white"
                          : ""
                      }`}
                    >
                      {label}
                      {sortKey === key ? (sortDesc ? " ↓" : " ↑") : ""}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((t) => (
                  <tr key={t.id} className="border-b border-line/50">
                    <td className="font-sans text-[13px] text-white py-3 pr-4 max-w-[220px]">
                      <ExpandableText text={t.name} maxChars={28} />
                    </td>
                    <td className="font-sans text-[13px] text-soft py-3 pr-4 whitespace-nowrap">
                      {formatDate(t.date)}
                    </td>
                    <td className="font-sans text-[13px] text-soft py-3 pr-4">{t.type ?? "—"}</td>
                    <td className="font-sans text-[13px] text-soft py-3 pr-4">{t.status ?? "—"}</td>
                    <td className="font-sans text-[13px] text-soft py-3 pr-4">{t.category ?? "—"}</td>
                    <td className="font-sans text-[13px] text-soft py-3 pr-4 whitespace-nowrap">
                      {format(t.amountEur)}
                    </td>
                    <td className="font-sans text-[13px] py-3 pr-4">
                      {t.hasReceipt ? (
                        <span className="text-green-400">Yes</span>
                      ) : (
                        <span className="text-red-400">No</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
