"use client";

import Script from "next/script";
import { useTrackingAllowed } from "@/lib/analytics/consent";

// Microsoft Clarity: session replays and heatmaps, to see where visitors
// hesitate on the sales pages and the forms. Loads only when
// NEXT_PUBLIC_CLARITY_ID is set, and only where measurement is allowed: outside
// the consent regions, or after "Accept" in the banner. In the consent regions
// nothing is requested from Microsoft before that.
//
// Once loaded, Clarity is told the visitor's choice through its Consent API v2
// (https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-consent-api-v2):
// measurement granted, advertising denied (we run no Microsoft ads). Clarity
// masks what visitors type into form fields by default.
const clarityId = process.env.NEXT_PUBLIC_CLARITY_ID;

export const CLARITY_ENABLED = Boolean(clarityId);

export default function Clarity() {
  const allowed = useTrackingAllowed();
  if (!clarityId || !allowed) return null;

  return (
    <Script
      id="ms-clarity"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: `
          (function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", ${JSON.stringify(clarityId)});
          window.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" });
        `,
      }}
    />
  );
}
