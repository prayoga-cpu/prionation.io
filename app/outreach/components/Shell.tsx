import type { ReactNode } from "react";
import { OutreachHeader } from "./OutreachHeader";
import { NavTabs } from "./NavTabs";

// Frame of every Outreach page: the header (with the switch to Finance), the
// section tabs, then the page.
export function Shell({ role, children }: { role: string; children: ReactNode }) {
  return (
    <main className="internal-ui max-w-[1200px] mx-auto px-4 sm:px-8 pb-28 md:pb-24">
      <OutreachHeader role={role} />
      <NavTabs />
      {children}
    </main>
  );
}
