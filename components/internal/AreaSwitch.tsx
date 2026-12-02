// The switch between the two internal areas. Finance and Outreach share one
// login (same emailed code, same session cookie), so this is a plain link:
// whoever is signed in to one is signed in to the other.
//
// A full page load on purpose: /finance and /outreach are separate root
// layouts, and each page must be re-checked against the session by proxy.ts.

const AREAS = {
  finance: { href: "/finance", label: "Finance" },
  outreach: { href: "/outreach", label: "Outreach" },
} as const;

export type InternalArea = keyof typeof AREAS;

export function AreaSwitch({
  to,
  variant = "pill",
}: {
  /** The area this button leads to (the one you are NOT in). */
  to: InternalArea;
  variant?: "pill" | "menu";
}) {
  const area = AREAS[to];
  const cls =
    variant === "menu"
      ? "block w-full text-left px-4 py-3 font-sans text-[13px] text-soft hover:bg-accent/10 hover:text-white transition-colors border-b border-line/50"
      : "inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 font-sans text-[12px] text-soft border border-line rounded-full px-4 py-2 hover:border-accent-30 hover:text-white transition-colors whitespace-nowrap";
  return (
    // A plain link on purpose (see the note at the top of this file).
    <a href={area.href} className={cls}>
      {area.label} <span aria-hidden="true">→</span>
    </a>
  );
}
