"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { deviceZone, exactLabel, relativeLabel, shortLabel } from "@/lib/internal/time";

// One clock for every LocalTime on the page, so "5 mins ago" keeps moving
// without each cell running its own timer.
const listeners = new Set<() => void>();
let timer: ReturnType<typeof setInterval> | undefined;
const TICK = 30_000;
function subscribe(fn: () => void) {
  listeners.add(fn);
  timer ??= setInterval(() => listeners.forEach((l) => l()), 15_000);
  return () => {
    listeners.delete(fn);
    if (listeners.size === 0 && timer) { clearInterval(timer); timer = undefined; }
  };
}
const snapshot = () => Math.floor(Date.now() / TICK) * TICK;
// On the server (and while hydrating) there is no device clock or time zone yet.
const serverSnapshot = () => 0;

type Tip = { x: number; y: number; below: boolean };

/**
 * A timestamp shown in the viewer's own time zone and date format, as "Just now",
 * "5 mins ago", "Yesterday" and so on. Hover it (or tap it, or focus it with the
 * keyboard) for the exact date, time and time zone.
 */
export function LocalTime({ value, format = "relative", className = "" }: { value?: string | null; format?: "relative" | "short"; className?: string }) {
  const now = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  const [tip, setTip] = useState<Tip | null>(null);
  const date = value ? new Date(value) : null;
  const valid = date !== null && !Number.isNaN(date.getTime());

  useEffect(() => {
    if (!tip) return;
    const close = () => setTip(null);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    window.addEventListener("scroll", close, true);
    window.addEventListener("resize", close);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", close, true);
      window.removeEventListener("resize", close);
      window.removeEventListener("keydown", onKey);
    };
  }, [tip]);

  if (!value || !valid) return <span className={className}>–</span>;

  // Before the browser takes over, show the UTC time rather than nothing.
  if (now === 0) return <time dateTime={value} className={className} suppressHydrationWarning>{value.slice(0, 16).replace("T", " ")} UTC</time>;

  const label = format === "short" ? shortLabel(date) : relativeLabel(date, new Date(now));
  const exact = exactLabel(date);

  function open(el: HTMLElement) {
    const r = el.getBoundingClientRect();
    const half = 150; // half the tooltip's maximum width
    setTip({ x: Math.min(Math.max(r.left + r.width / 2, half + 8), window.innerWidth - half - 8), y: r.top > 110 ? window.innerHeight - r.top + 6 : r.bottom + 6, below: r.top <= 110 });
  }

  return (
    <>
      <time
        dateTime={value}
        tabIndex={0}
        aria-label={`${label}. ${exact}`}
        className={`cursor-default rounded-sm decoration-dotted underline-offset-4 hover:underline focus-visible:underline ${className}`}
        onMouseEnter={(e) => open(e.currentTarget)}
        onMouseLeave={() => setTip(null)}
        onFocus={(e) => open(e.currentTarget)}
        onBlur={() => setTip(null)}
        onClick={(e) => (tip ? setTip(null) : open(e.currentTarget))}
      >
        {label}
      </time>
      {tip && createPortal(
        <div
          role="tooltip"
          style={{ position: "fixed", left: tip.x, transform: "translateX(-50%)", ...(tip.below ? { top: tip.y } : { bottom: tip.y }), maxWidth: 300 }}
          className="pointer-events-none z-[200] rounded-lg border border-line-soft bg-card-soft px-3 py-2 font-sans text-[12px] leading-snug text-white shadow-xl"
        >
          <span className="block">{exact}</span>
          <span className="mt-0.5 block text-muted">{deviceZone()} · {date.toISOString().slice(0, 19).replace("T", " ")} UTC</span>
        </div>,
        document.body,
      )}
    </>
  );
}
