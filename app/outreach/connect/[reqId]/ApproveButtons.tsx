"use client";

import { useState } from "react";
import { btnCls, btnGhostCls } from "../../components/ui";

// Sends the answer with the dashboard session, then moves the browser to the
// address Claude is waiting on.
export function ApproveButtons({ id }: { id: string }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const answer = async (allow: boolean) => {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/oauth/approve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, allow }),
      });
      const data = (await res.json()) as { redirect?: string; error?: string };
      if (!res.ok || !data.redirect) throw new Error(data.error ?? "Something went wrong.");
      window.location.assign(data.redirect);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
      setBusy(false);
    }
  };

  return (
    <div className="mt-6">
      <div className="flex flex-wrap gap-3">
        <button type="button" disabled={busy} onClick={() => answer(true)} className={btnCls}>{busy ? "One moment…" : "Allow"}</button>
        <button type="button" disabled={busy} onClick={() => answer(false)} className={btnGhostCls}>Don&apos;t allow</button>
      </div>
      {error && <p role="alert" className="mt-3 text-[13px] text-[#ff8f8f]">{error}</p>}
    </div>
  );
}
