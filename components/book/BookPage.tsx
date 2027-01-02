"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";
import { BlueprintForm } from "@/components/sections/engage/BlueprintForm";
import { bookHref, readBookHash, type BookTab } from "@/lib/content/next-step";
import { trackEvent } from "@/lib/analytics/events";

// The calendar starts from the visitor's own date and time zone: browser only.
const MeetUsTab = dynamic(() => import("@/components/sections/engage/MeetUsTab").then((mod) => mod.MeetUsTab), {
  ssr: false,
  loading: () => <div className="min-h-[480px]" aria-hidden="true" />,
});

const TABS: BookTab[] = ["call", "quote"];

export function BookPage() {
  const t = useTranslations("Book");
  const pages = useTranslations("Pages");
  const ok = useTranslations("Engage.success");
  const [state, setState] = useState<{ tab: BookTab; from?: string }>({ tab: "call" });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const read = () => setState(readBookHash(window.location.hash));
    read();
    trackEvent("book_view", { from: readBookHash(window.location.hash).from ?? "-", tab: readBookHash(window.location.hash).tab });
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  const { tab, from } = state;
  const key = from?.includes("/") ? `${from.replace("/", ".")}.navLabel` : undefined;
  const about = key && pages.has(key) ? pages(key) : undefined;

  const choose = (next: BookTab) => {
    setState({ tab: next, from });
    window.history.replaceState(null, "", bookHref(next, from).slice("/book".length));
  };

  return (
    <div className="max-w-[920px] mx-auto">
      <h1 className="m-0 font-sans font-extrabold text-[20px] sm:text-[clamp(30px,4vw,48px)] leading-[1.08] tracking-[-0.03em] text-white">{t("title")}</h1>
      <p className="mt-2 sm:mt-4 mb-0 max-w-[60ch] text-soft text-[14px] sm:text-[16px] leading-[1.6]">{t("intro")}</p>
      {about && (
        <p className="mt-3 mb-0 inline-flex max-w-full flex-wrap gap-x-1.5 rounded-xl border border-line-soft bg-card px-3 py-1.5 text-[13px] text-soft">
          {t("about")} <span className="font-semibold text-white">{about}</span>
        </p>
      )}

      <div role="tablist" aria-label={t("title")} className="mt-5 sm:mt-8 mb-5 sm:mb-8 grid grid-cols-2 gap-1 rounded-full border border-line-soft bg-card p-1 sm:inline-grid">
        {TABS.map((k) => (
          <button
            key={k}
            type="button"
            role="tab"
            id={`book-tab-${k}`}
            aria-selected={tab === k}
            aria-controls="book-panel"
            onClick={() => choose(k)}
            className={`h-10 cursor-pointer rounded-full px-3 sm:px-6 font-sans text-[14px] font-semibold transition-colors ${tab === k ? "bg-accent text-white" : "text-soft hover:text-white"}`}
          >
            {t(`tab_${k}`)}
          </button>
        ))}
      </div>

      <div role="tabpanel" id="book-panel" aria-labelledby={`book-tab-${tab}`}>
        {tab === "call" ? (
          <MeetUsTab topic={from} />
        ) : sent ? (
          <div role="status" className="rounded-[20px] border border-line-soft bg-card p-4 sm:p-8">
            <h2 className="m-0 font-sans font-bold text-white text-[16px] sm:text-[24px]">{ok("title")}</h2>
            <p className="mt-2 mb-0 max-w-[56ch] text-soft text-[14px] sm:text-[15px] leading-[1.6]">{ok("desc")}</p>
          </div>
        ) : (
          <div className="rounded-[20px] border border-line-soft bg-card p-3 sm:p-8">
            <h2 className="m-0 font-sans font-bold text-white text-[16px] sm:text-[24px]">{t("quote_title")}</h2>
            <p className="mt-1 sm:mt-2 mb-5 sm:mb-8 max-w-[56ch] text-soft text-[14px] sm:text-[15px] leading-[1.6]">{t("quote_desc")}</p>
            <BlueprintForm placement="book" topic={from} onSubmitted={() => setSent(true)} />
          </div>
        )}
      </div>
    </div>
  );
}
