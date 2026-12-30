"use client";

import type { ReactNode } from "react";
import { trackEvent } from "@/lib/analytics/events";

// A plain file link that records the download. Small on purpose: the preview
// table around it stays server-rendered.
export function TrackedDownload({ href, params, className, children }: { href: string; params: Record<string, string>; className: string; children: ReactNode }) {
  return (
    <a href={href} download onClick={() => trackEvent("template_download", params)} className={className}>
      {children}
    </a>
  );
}
