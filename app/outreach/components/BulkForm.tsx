"use client";

import { useRef, useState, type ReactNode } from "react";
import { SubmitButton } from "./SubmitButton";
import { btnCls, btnGhostCls, checkCls } from "./ui";

// The select-and-act bar of the Leads table. The table itself stays a server
// component: its rows carry <input type="checkbox" name="id">, and this form
// only watches them. Archive hides leads and can be undone; Delete moves them
// to the Notion trash and asks first. With the person's Gmail connected,
// "Send with Gmail" approves the ticked leads' ready drafts for the queue.
export function BulkForm({
  action, view, total, gmail = false, children,
}: { action: (f: FormData) => void | Promise<void>; view: "active" | "archived"; total: number; gmail?: boolean; children: ReactNode }) {
  const ref = useRef<HTMLFormElement>(null);
  const [count, setCount] = useState(0);
  const boxes = () => Array.from(ref.current?.querySelectorAll<HTMLInputElement>('input[name="id"]') ?? []);
  const sync = () => setCount(boxes().filter((b) => b.checked).length);
  const clear = () => { boxes().forEach((b) => (b.checked = false)); ref.current?.querySelectorAll<HTMLInputElement>("input[data-select-all]").forEach((b) => (b.checked = false)); sync(); };

  return (
    <form
      ref={ref}
      action={action}
      onChange={(e) => {
        const t = e.target as unknown as HTMLInputElement;
        if (t.dataset.selectAll !== undefined) boxes().forEach((b) => (b.checked = t.checked));
        sync();
      }}
    >
      <input type="hidden" name="view" value={view} />
      <label className="mb-2 flex min-h-[44px] w-fit cursor-pointer items-center gap-3 text-[14px] text-soft sm:text-[13px]">
        <input type="checkbox" data-select-all className={checkCls} /> Select all {total} shown
      </label>
      {children}

      {count > 0 && (
        <div
          role="region"
          aria-label="Selected leads"
          className="fixed inset-x-3 z-40 flex flex-wrap items-center gap-2 rounded-2xl border border-line bg-card p-2.5 shadow-2xl md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:bottom-6"
          style={{ bottom: "calc(68px + env(safe-area-inset-bottom))" }}
        >
          <span className="px-2 text-[14px] text-white" aria-live="polite">{count} selected</span>
          {gmail && view === "active" && (
            <SubmitButton
              name="command" value="gmail" pending="Approving…" className={btnCls}
              confirm={`Approve the ready drafts of ${count} lead${count === 1 ? "" : "s"}? They go out from your Gmail, one a minute. Leads without a ready draft are left out.`}
            >
              Send with Gmail
            </SubmitButton>
          )}
          <SubmitButton name="command" value={view === "archived" ? "restore" : "archive"} className={btnGhostCls} pending="Working…">
            {view === "archived" ? "Restore" : "Archive"}
          </SubmitButton>
          <SubmitButton
            name="command" value="delete" pending="Deleting…"
            confirm={`Delete ${count} lead${count === 1 ? "" : "s"}? They move to the Notion trash and stay there for 30 days.`}
            className={`${btnGhostCls} hover:!border-[#ff8f8f]/50 hover:!text-[#ff8f8f]`}
          >
            Delete
          </SubmitButton>
          <button type="button" onClick={clear} className={`${btnGhostCls} ml-auto`}>Clear</button>
        </div>
      )}
    </form>
  );
}
