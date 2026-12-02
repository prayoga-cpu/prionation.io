import type { ReactNode } from "react";
import { OutreachHeader } from "./OutreachHeader";
import { NavTabs } from "./NavTabs";

// Frame of every Outreach page: the header (with the switch to Finance), the
// section tabs, then the page.
export function Shell({ role, children }: { role: string; children: ReactNode }) {
  return (
    <main className="max-w-[1200px] mx-auto px-5 sm:px-8 pb-24">
      <OutreachHeader role={role} />
      <NavTabs />
      {children}
    </main>
  );
}
