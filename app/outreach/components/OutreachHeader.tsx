"use client";

import { useState } from "react";
import { AreaSwitch } from "@/components/internal/AreaSwitch";
import { PillLogo } from "@/app/finance/components/PillLogo";

const ROLE_LABEL: Record<string, string> = { ceo: "Founder & CEO", cro: "CRO" };

export function OutreachHeader({ role }: { role: string }) {
  const [signingOut, setSigningOut] = useState(false);

  async function handleSignOut() {
    setSigningOut(true);
    // One session for both internal areas, so one sign-out endpoint.
    await fetch("/api/finance/auth/signout", { method: "POST" });
    window.location.href = "/finance/login?next=/outreach";
  }

  return (
    <header className="py-3 sm:py-8 border-b border-line">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <PillLogo compact />
          <p className="font-pixel text-[7px] sm:text-[8px] tracking-[0.1em] text-muted uppercase mt-1.5 truncate">
            Outreach<span className="hidden sm:inline"> · {ROLE_LABEL[role] ?? role}</span>
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <AreaSwitch to="finance" />
          <button
            onClick={handleSignOut}
            disabled={signingOut}
            className="min-h-[44px] px-2 font-sans text-[13px] text-muted hover:text-white transition-colors disabled:opacity-50 cursor-pointer"
          >
            Sign out
          </button>
        </div>
      </div>
    </header>
  );
}
