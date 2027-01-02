"use client";

import { useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { trackEvent } from "@/lib/analytics/events";
import { NextStepButtons } from "../NextStepButtons";

// A plain file link that records the download. Small on purpose: the preview
// table around it stays server-rendered. Once the file is on its way, it says
// what to do the day the file is too small. Nothing blocks the download.
export function TrackedDownload({ href, params, className, children }: { href: string; params: Record<string, string>; className: string; children: ReactNode }) {
  const t = useTranslations("Book");
  const [done, setDone] = useState(false);
  return (
    <>
      <a
        href={href}
        download
        onClick={() => {
          trackEvent("template_download", params);
          setDone(true);
        }}
        className={className}
      >
        {children}
      </a>
      <div aria-live="polite" className={done ? "order-last basis-full" : "hidden"}>
        {done && (
          <div className="rounded-xl border border-accent/30 bg-accent/10 p-3 sm:p-4">
            <p className="m-0 text-white text-[14px] font-semibold">{t("after_title")}</p>
            <p className="mt-1 mb-3 text-soft text-[13px] leading-[1.5]">{t("after_body")}</p>
            <NextStepButtons from={`templates/${params.template}`} place="after-download" />
          </div>
        )}
      </div>
    </>
  );
}
