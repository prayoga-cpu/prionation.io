"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { trackEvent } from "@/lib/analytics/events";
import { UI, hubLocale } from "@/lib/content/hubs";
import { ownerGuideFor } from "@/lib/content/owner-bridge";

const LINK_CLS =
  "text-white font-semibold underline underline-offset-4 decoration-accent hover:text-accent transition-colors";

// A short note at the top of a page written for technical teams: it sends an
// owner to the guide that answers the same question, or to the Blueprint Sprint.
export function OwnerBridge({ from, className = "" }: { from: string; className?: string }) {
  const locale = useLocale();
  const guides = useTranslations("Pages.guides");
  const ui = UI[hubLocale(locale)];
  const guide = ownerGuideFor(from);
  if (!guide) return null;

  return (
    <aside
      aria-label={ui.bridgeLabel}
      className={`border-l-2 border-accent pl-3 sm:pl-4 text-soft text-[14px] leading-[1.6] font-sans ${className}`}
    >
      <p className="m-0">{ui.bridgeLead}</p>
      <p className="m-0 mt-1">
        {ui.bridgeRead}{" "}
        <Link
          href={`/guides/${guide}`}
          onClick={() => trackEvent("owner_bridge_click", { from, to: guide, locale })}
          className={LINK_CLS}
        >
          {guides(`${guide}.navLabel`)}{"\u00a0"}→
        </Link>
        <span aria-hidden="true" className="opacity-40 mx-2">·</span>
        <Link
          href="/blueprint-sprint"
          onClick={() => trackEvent("owner_bridge_click", { from, to: "blueprint-sprint", locale })}
          className={LINK_CLS}
        >
          {ui.bridgeSprint}{"\u00a0"}→
        </Link>
      </p>
    </aside>
  );
}
