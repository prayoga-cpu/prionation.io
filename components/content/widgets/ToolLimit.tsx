"use client";

import { useEffect } from "react";
import { Link } from "@/i18n/routing";
import { NextStepButtons } from "@/components/content/NextStepButtons";
import { trackEvent } from "@/lib/analytics/events";

export const INPUT_CLS =
  "w-full min-w-0 h-9 px-2 rounded-lg bg-transparent border border-line-soft text-white text-base font-sans tabular-nums placeholder:text-muted focus:outline-none focus:border-accent";
export const SMALL_BTN =
  "inline-flex items-center justify-center h-9 px-4 rounded-full border border-line-soft text-soft text-[13px] font-semibold cursor-pointer hover:text-white hover:border-soft transition-colors disabled:cursor-default disabled:opacity-50";

// Shown when a free tool is full: the bigger free file first, then us.
export function ToolLimit({ tool, title, body, file, fileHref }: { tool: string; title: string; body: string; file: string; fileHref: string }) {
  useEffect(() => trackEvent("tool_limit", { tool }), [tool]);
  return (
    <div role="status" className="mt-4 rounded-xl border border-accent/40 bg-accent/5 p-3 sm:p-4">
      <p className="m-0 font-sans font-semibold text-white text-[14px] leading-snug">{title}</p>
      <p className="mt-1 mb-3 text-soft text-[14px] leading-[1.6]">
        {body}{" "}
        <Link href={fileHref} className="text-white font-semibold underline underline-offset-4 decoration-accent hover:text-accent transition-colors">
          {file}
        </Link>
      </p>
      <NextStepButtons from={`frameworks/${tool}`} place="tool_limit" />
    </div>
  );
}
