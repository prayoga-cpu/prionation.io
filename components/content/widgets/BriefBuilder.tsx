"use client";

import { bookHref } from "@/lib/content/next-step";
import { useState } from "react";
import { Link } from "@/i18n/routing";
import { trackEvent } from "@/lib/analytics/events";
import { BRIEF_PARTS, BRIEF_TEXT, briefBlocks, briefFileName, briefPlainText, filledParts, type Brief } from "@/lib/content/brief";
import { buildDocx } from "@/lib/content/docx";

// The one-page software brief, filled in on the page and downloaded as a Word
// file. The file is built in the browser: nothing the visitor types is sent.

const FIELD_CLS =
  "w-full px-3 py-2 rounded-lg bg-transparent border border-line-soft text-white text-base leading-[1.45] font-sans placeholder:text-muted focus:outline-none focus:border-accent";
const DOCX_TYPE = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";

export function BriefBuilder({ locale }: { locale: string }) {
  const t = BRIEF_TEXT[locale] ?? BRIEF_TEXT.en;
  const [brief, setBrief] = useState<Brief>({});
  const [done, setDone] = useState<"" | "downloaded" | "copied" | "failed">("");
  const filled = filledParts(brief);
  const ready = filled > 0;

  const set = (key: keyof Brief, value: string) => {
    setDone("");
    setBrief((prev) => ({ ...prev, [key]: value }));
  };

  const download = () => {
    const url = URL.createObjectURL(new Blob([buildDocx(briefBlocks(brief, t))], { type: DOCX_TYPE }));
    const a = document.createElement("a");
    a.href = url;
    a.download = briefFileName(brief, t);
    document.body.appendChild(a);
    a.click();
    a.remove();
    // Safari reads the blob after the click returns.
    setTimeout(() => URL.revokeObjectURL(url), 10_000);
    setDone("downloaded");
    trackEvent("brief_download", { locale, parts: filled });
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(briefPlainText(brief, t));
      setDone("copied");
      trackEvent("brief_copy", { locale, parts: filled });
    } catch {
      setDone("failed");
    }
  };

  return (
    <div id="brief-builder" className="scroll-mt-[110px] bg-card border border-line-soft rounded-[20px] p-3 sm:p-6 md:p-7">
      <h2 className="font-sans font-bold text-white text-[16px] sm:text-[18px] md:text-[20px] mb-2">{t.title}</h2>
      <p className="text-soft text-[14px] leading-[1.6] mb-4 sm:mb-6">{t.intro}</p>

      <div className="flex flex-col gap-4">
        <label className="flex flex-col gap-1">
          <span className="text-white text-[14px] font-semibold">{t.business}</span>
          <input autoComplete="organization" maxLength={120} value={brief.business ?? ""} onChange={(e) => set("business", e.target.value)} className={`${FIELD_CLS} h-10`} />
        </label>
        {BRIEF_PARTS.map((key, i) => (
          <label key={key} className="flex flex-col gap-1">
            <span className="text-white text-[14px] font-semibold">
              {i + 1}. {t.parts[key].label}
            </span>
            <span className="text-muted text-[12px] leading-snug">{t.parts[key].hint}</span>
            <textarea
              rows={key === "job" ? 4 : 2}
              maxLength={3000}
              value={brief[key] ?? ""}
              onChange={(e) => set(key, e.target.value)}
              placeholder={t.parts[key].example}
              className={`${FIELD_CLS} resize-y`}
            />
          </label>
        ))}
      </div>

      <div className="mt-5 pt-5 border-t border-line-soft">
        <p className="text-soft text-[14px] leading-[1.6] mb-3">{t.progress(filled)}</p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={download}
            disabled={!ready}
            className="inline-flex items-center gap-2 px-5 h-10 rounded-full bg-accent text-white font-sans font-semibold text-[14px] hover:bg-accent/90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {t.download} <span aria-hidden="true" className="text-[12px] opacity-80">↓</span>
          </button>
          <button
            type="button"
            onClick={copy}
            disabled={!ready}
            className="inline-flex items-center px-5 h-10 rounded-full border border-line-soft text-soft font-sans font-semibold text-[14px] hover:text-white hover:border-soft transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {t.copy}
          </button>
        </div>
        <div aria-live="polite">
          {done && (
            <p className="text-white text-[14px] leading-[1.6] mt-3 mb-0">
              {t.status[done]}{" "}
              {done !== "failed" && (
                <Link
                  href={bookHref("quote", "tool/brief-builder")}
                  onClick={() => trackEvent("guide_cta_click", { section: "guides", slug: "brief-builder", locale, place: done })}
                  className="font-semibold underline underline-offset-4 decoration-accent hover:text-accent transition-colors"
                >
                  {t.cta} →
                </Link>
              )}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
