"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { useScrollChrome } from "@/hooks/useScrollChrome";
import { holdPageForSheet } from "@/lib/ui/sheet-lock";
import { RememberedLink } from "@/components/internal/ViewMemory";

type Tab = { href: string; label: string; icon: ReactNode };

const svg = (d: string) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

const TABS: Tab[] = [
  { href: "/outreach", label: "Today", icon: svg("M3 11.5 12 4l9 7.5M5.5 10v9.5h13V10") },
  { href: "/outreach/leads", label: "Leads", icon: svg("M16 20v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 18.5V20M10 11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM20 20v-1.5a3.5 3.5 0 0 0-2.5-3.4M15.5 4.7a3.5 3.5 0 0 1 0 6.6") },
  { href: "/outreach/searches", label: "Searches", icon: svg("M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM20 20l-4-4") },
  { href: "/outreach/templates", label: "Messages", icon: svg("M4 6.5h16v11H4zM4 7l8 6 8-6") },
  { href: "/outreach/posts", label: "Posts", icon: svg("M5 19h14M7 15l9.5-9.5 2.5 2.5L9.5 17.5 6.5 18z") },
  { href: "/outreach/sending", label: "Sending", icon: svg("M21 3 10.5 13.5M21 3l-6.5 18-4-7.5L3 9.5z") },
  { href: "/outreach/metrics", label: "Metrics", icon: svg("M5 19V11M12 19V5M19 19v-5") },
  { href: "/outreach/claude", label: "Claude", icon: svg("M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6") },
];

// On a phone the main sections sit in a bar at the bottom, where the thumb is;
// the rest open from "More". On a desktop they are the tabs under the header.
const PRIMARY = ["/outreach", "/outreach/leads", "/outreach/templates", "/outreach/posts"];

const isActive = (pathname: string, href: string) => (href === "/outreach" ? pathname === href : pathname.startsWith(href));

export function NavTabs() {
  useScrollChrome();
  const pathname = usePathname();
  const [more, setMore] = useState(false);
  const primary = TABS.filter((t) => PRIMARY.includes(t.href));
  const rest = TABS.filter((t) => !PRIMARY.includes(t.href));
  const moreActive = rest.some((t) => isActive(pathname, t.href));

  useEffect(() => {
    if (!more) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMore(false);
    window.addEventListener("keydown", onKey);
    // The sheet holds the page still: scrolling behind it used to slide the bar
    // it opens from out of view and leave the sheet floating. A locked page also
    // keeps the bars shown (hooks/useScrollChrome.ts). Reaching md (a phone
    // turned to landscape) closes the sheet, which is hidden from there, so the
    // page is never left locked with nothing on screen to unlock it.
    const release = holdPageForSheet(
      { matchMedia: (q) => window.matchMedia(q), innerWidth: window.innerWidth, root: document.documentElement, body: document.body },
      () => setMore(false),
    );
    return () => {
      window.removeEventListener("keydown", onKey);
      release();
    };
  }, [more]);

  return (
    <>
      {/* Desktop: tabs under the header, kept in view while the page scrolls.
          The backgrounds are written out: the theme colours are bare var()s, on
          which Tailwind 3 cannot apply an opacity, so `bg-bg/90` produced no CSS
          and the rows scrolled visibly under the tabs and the phone bar. */}
      <nav aria-label="Outreach sections" className="sticky top-0 z-30 -mx-1 hidden gap-1 border-b border-line bg-[rgba(8,9,13,0.9)] py-3 backdrop-blur md:flex">
        {TABS.map((t) => {
          const active = isActive(pathname, t.href);
          return (
            <RememberedLink
              key={t.href}
              href={t.href}
              aria-current={active ? "page" : undefined}
              className={`rounded-full px-3.5 py-1.5 text-[13px] whitespace-nowrap transition-colors ${active ? "bg-white/10 text-white" : "text-muted hover:text-white"}`}
            >
              {t.label}
            </RememberedLink>
          );
        })}
      </nav>

      {/* Phone: bar at the bottom edge, clear of the home indicator. */}
      <nav
        aria-label="Outreach sections"
        className="pn-chrome-bottom fixed inset-x-0 bottom-0 z-40 border-t border-line bg-[rgba(8,9,13,0.95)] backdrop-blur md:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <ul className="mx-auto grid max-w-[520px] grid-cols-5">
          {primary.map((t) => {
            const active = isActive(pathname, t.href);
            return (
              <li key={t.href}>
                <RememberedLink href={t.href} onClick={() => setMore(false)} aria-current={active ? "page" : undefined} className={`flex min-h-[56px] flex-col items-center justify-center gap-0.5 text-[11px] ${active ? "text-white" : "text-muted"}`}>
                  <span className={active ? "text-accent" : ""}>{t.icon}</span>
                  {t.label}
                </RememberedLink>
              </li>
            );
          })}
          <li>
            <button
              type="button"
              aria-expanded={more}
              aria-controls="more-sections"
              onClick={() => setMore((v) => !v)}
              className={`flex min-h-[56px] w-full cursor-pointer flex-col items-center justify-center gap-0.5 text-[11px] ${more || moreActive ? "text-white" : "text-muted"}`}
            >
              <span className={more || moreActive ? "text-accent" : ""}>{svg("M5 12h.01M12 12h.01M19 12h.01")}</span>
              More
            </button>
          </li>
        </ul>
      </nav>

      {more && (
        <div className="fixed inset-0 z-30 md:hidden" onClick={() => setMore(false)}>
          <div className="absolute inset-0 bg-black/60" />
          <ul
            id="more-sections"
            className="absolute inset-x-3 rounded-2xl border border-line bg-card p-2"
            style={{ bottom: "calc(64px + env(safe-area-inset-bottom))" }}
            onClick={(e) => e.stopPropagation()}
          >
            {rest.map((t) => (
              <li key={t.href}>
                <RememberedLink href={t.href} onClick={() => setMore(false)} aria-current={isActive(pathname, t.href) ? "page" : undefined} className={`flex min-h-[48px] items-center gap-3 rounded-xl px-3 text-[14px] sm:text-[15px] ${isActive(pathname, t.href) ? "bg-white/10 text-white" : "text-soft"}`}>
                  <span className="text-muted">{t.icon}</span>
                  {t.label}
                </RememberedLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
