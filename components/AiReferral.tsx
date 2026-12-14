"use client";

import { useEffect } from "react";
import { aiSourceFrom } from "@/lib/analytics/ai-referral";
import { trackEvent } from "@/lib/analytics/events";

// Counts visits that arrive from an AI assistant, once per page load (a client-
// side navigation keeps the same document.referrer, so the empty dependency
// list fires once). The count goes to our own anonymous daily totals
// (/api/m/a, no cookie, nothing stored on the device); GA4 also gets an event,
// but only if the visitor accepted analytics.
export default function AiReferral() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const source = aiSourceFrom(document.referrer, params.get("utm_source"));
    if (!source) return;
    const [, locale = "", section = ""] = window.location.pathname.split("/");
    const query = new URLSearchParams({ s: source, l: locale, p: section || "home" });
    try {
      navigator.sendBeacon?.(`/api/m/a?${query}`);
    } catch {
      /* best-effort */
    }
    trackEvent("ai_referral", { source, locale, section: section || "home" });
  }, []);
  return null;
}
