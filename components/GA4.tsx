"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import Script from "next/script";
import { useTrackingAllowed } from "@/lib/analytics/consent";

// GA4 is the analytics backbone (no Vercel Pro). Loads gtag.js when
// NEXT_PUBLIC_GA4_ID (a G-XXXXXXXXXX Measurement ID) is set, and sends a
// page_view on client-side route changes. Conversion/funnel events are sent
// via lib/analytics/events.ts (trackEvent). Inert (renders null) until the env
// var is set, so it is safe to ship before the GA4 property exists.
// Consent: in consent-required regions (EEA/UK/CH + French overseas, see
// proxy.ts) gtag.js is not loaded at all until the visitor taps "Accepter"
// ("basic" consent mode) — no cookieless pings before consent or after a
// refusal. Elsewhere it loads by default. The inline consent defaults below
// therefore always resolve to granted when the script is present.
// Tolerate the env value being set with OR without the "G-" prefix — GA4
// requires the G- form, and Vercel sometimes holds just the suffix.
const RAW_GA_ID = process.env.NEXT_PUBLIC_GA4_ID;
const GA_ID = RAW_GA_ID
  ? RAW_GA_ID.startsWith("G-")
    ? RAW_GA_ID
    : `G-${RAW_GA_ID}`
  : undefined;

// gtag.js costs ~0.5 s of main-thread time on a mid-range phone and is the
// largest script on every page. Its inline stub (below) queues every command
// in dataLayer from the start, so the library itself can wait for the first
// sign of a real visitor (scroll, tap, key, mouse) and then load at the next
// idle moment: nothing is lost, the queued page_view and events are sent then.
// A visitor who leaves without any interaction is not counted.
const FIRST_INTERACTION = ["scroll", "pointerdown", "keydown", "touchstart", "mousemove"] as const;
let interacted = false;
if (typeof window !== "undefined") {
  const mark = () => {
    interacted = true;
    FIRST_INTERACTION.forEach((e) => window.removeEventListener(e, mark));
  };
  FIRST_INTERACTION.forEach((e) => window.addEventListener(e, mark, { passive: true }));
}

function useAfterFirstInteraction(enabled: boolean): boolean {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!enabled || ready) return;
    const idle = (cb: () => void) => {
      if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(cb, { timeout: 2000 });
      else window.setTimeout(cb, 200);
    };
    const go = () => idle(() => setReady(true));
    if (interacted) {
      go();
      return;
    }
    const onFirst = () => {
      FIRST_INTERACTION.forEach((e) => window.removeEventListener(e, onFirst));
      go();
    };
    FIRST_INTERACTION.forEach((e) => window.addEventListener(e, onFirst, { passive: true, once: true }));
    return () => FIRST_INTERACTION.forEach((e) => window.removeEventListener(e, onFirst));
  }, [enabled, ready]);
  return ready;
}

export default function GA4() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const initialised = useRef(false);
  const allowed = useTrackingAllowed();
  const loadLibrary = useAfterFirstInteraction(!!GA_ID && allowed);

  useEffect(() => {
    if (!GA_ID || !allowed) return;
    // The gtag config below already fires the initial page_view; skip the first
    // render to avoid double-counting, then track subsequent SPA navigations.
    if (!initialised.current) {
      initialised.current = true;
      return;
    }
    const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
    const qs = searchParams?.toString();
    gtag?.("event", "page_view", { page_path: pathname + (qs ? `?${qs}` : "") });
  }, [pathname, searchParams, allowed]);

  if (!GA_ID || !allowed) return null;

  return (
    <>
      {loadLibrary && (
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      )}
      <Script
        id="ga4-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            var pnReq; try { var pnV = ('; ' + document.cookie).split('; pn_eu=')[1]; pnReq = pnV ? pnV[0] !== '0' : true; } catch (e) { pnReq = true; }
            var pnC; try { pnC = localStorage.getItem('pn_consent'); } catch (e) { pnC = null; }
            var pnG = !pnReq || pnC === 'granted';
            gtag('consent', 'default', {
              ad_storage: pnG ? 'granted' : 'denied',
              analytics_storage: pnG ? 'granted' : 'denied',
              ad_user_data: pnG ? 'granted' : 'denied',
              ad_personalization: pnG ? 'granted' : 'denied',
              wait_for_update: 500
            });
            gtag('js', new Date());
            gtag('config', '${GA_ID}');
          `,
        }}
      />
    </>
  );
}
