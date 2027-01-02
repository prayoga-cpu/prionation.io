"use client";

import { useLocale, useTranslations } from "next-intl";
import { TrackedLink } from "./TrackedLink";
import { bookHref } from "@/lib/content/next-step";

// The two ways to talk to us, side by side: a call, or a quote.
export function NextStepButtons({ from, place, className = "" }: { from: string; place: string; className?: string }) {
  const t = useTranslations("Book");
  const locale = useLocale();
  const params = (to: string) => ({ from, place, to, locale });
  return (
    <div className={`flex flex-wrap items-center gap-2 sm:gap-3 ${className}`}>
      <TrackedLink
        href={bookHref("call", from)}
        event="next_step_click"
        params={params("call")}
        className="inline-flex items-center gap-2 px-4 sm:px-5 h-10 rounded-full bg-accent text-white font-sans font-semibold text-[14px] hover:bg-accent/90 transition-colors"
      >
        {t("cta_call")} <span aria-hidden="true" className="text-[12px] opacity-80">→</span>
      </TrackedLink>
      <TrackedLink
        href={bookHref("quote", from)}
        event="next_step_click"
        params={params("quote")}
        className="inline-flex items-center gap-2 px-4 sm:px-5 h-10 rounded-full border border-line-soft text-white font-sans font-semibold text-[14px] hover:border-soft transition-colors"
      >
        {t("cta_quote")}
      </TrackedLink>
    </div>
  );
}
