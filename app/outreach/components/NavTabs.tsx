"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "/outreach", label: "Today" },
  { href: "/outreach/leads", label: "Leads" },
  { href: "/outreach/searches", label: "Searches" },
  { href: "/outreach/templates", label: "Messages" },
  { href: "/outreach/posts", label: "Posts" },
  { href: "/outreach/metrics", label: "Metrics" },
  { href: "/outreach/claude", label: "Claude" },
];

export function NavTabs() {
  const pathname = usePathname();
  return (
    <nav aria-label="Outreach sections" className="flex gap-1 overflow-x-auto border-b border-line py-3 -mx-1">
      {TABS.map((t) => {
        const active = t.href === "/outreach" ? pathname === t.href : pathname.startsWith(t.href);
        return (
          <Link
            key={t.href}
            href={t.href}
            aria-current={active ? "page" : undefined}
            className={`rounded-full px-3.5 py-1.5 text-[13px] whitespace-nowrap transition-colors ${
              active ? "bg-white/10 text-white" : "text-muted hover:text-white"
            }`}
          >
            {t.label}
          </Link>
        );
      })}
    </nav>
  );
}
