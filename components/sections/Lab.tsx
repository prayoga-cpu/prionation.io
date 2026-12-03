"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { SectionHead, Btn } from "../ui/Atoms";
import { Link } from "@/i18n/routing";
import { LabStage } from "../ui/LabStage";
import { LAB_APPS } from "@/lib/content/lab";
import { trackEvent } from "@/lib/analytics/events";

/* Our own products, as a dock of app icons: pick one, see it, try it.
   Sits after the FAQ, below the offer and the booking form, so it never
   competes with the funnel; it ends on a line that leads back to it.
   Client work stays in SelectedWork. Add an app in lib/content/lab.ts. */
export function Lab() {
  const t = useTranslations("Lab");
  const [activeId, setActiveId] = useState(LAB_APPS[0].id);
  const app = LAB_APPS.find((a) => a.id === activeId) ?? LAB_APPS[0];
  const facts = t.raw(`apps.${app.id}.facts`) as string[];

  const goStart = () => {
    trackEvent("lab_cta_click", { app: app.id });
    window.location.hash = "engage?tab=diagnostic";
    document.getElementById("engage")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="lab" className="relative px-page-x py-14 sm:py-[120px] max-w-max-w mx-auto">
      <SectionHead n="09" label={t("label")} title={t("title")} />
      <p className="text-soft text-[15px] md:text-[17px] leading-[1.7] max-w-[60ch] -mt-6 mb-10">{t("intro")}</p>

      {/* Dock */}
      <div role="group" aria-label={t("dock_label")} className="flex flex-wrap gap-4 mb-8">
        {LAB_APPS.map((a) => {
          const on = a.id === app.id;
          return (
            <button
              key={a.id}
              type="button"
              aria-pressed={on}
              onClick={() => {
                setActiveId(a.id);
                trackEvent("lab_app_select", { app: a.id });
              }}
              className="group flex flex-col items-center gap-2.5 cursor-pointer focus-visible:outline-none"
            >
              <span
                className={`relative block h-[76px] w-[76px] rounded-[20px] border bg-card-soft p-2.5 transition-all duration-200 group-hover:-translate-y-1 group-focus-visible:ring-2 group-focus-visible:ring-accent ${
                  on ? "border-accent shadow-[0_10px_30px_rgba(88,101,242,0.35)]" : "border-line"
                }`}
              >
                <Image src={a.icon} alt={`${a.name} app icon`} aria-hidden="true" width={112} height={112} className="h-full w-full object-contain" />
              </span>
              <span className={`text-[12px] font-semibold ${on ? "text-white" : "text-muted"}`}>{a.name}</span>
              <span aria-hidden="true" className={`h-1 w-1 rounded-full ${on ? "bg-accent" : "bg-transparent"}`} />
            </button>
          );
        })}
      </div>

      {/* Selected app */}
      <div className="bg-card rounded-[24px] border border-line p-5 md:p-7 flex flex-col gap-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-[62ch]">
            <div className="font-pixel text-[9px] tracking-[0.16em] text-accent uppercase">{t(`apps.${app.id}.tag`)}</div>
            <h3 className="font-sans font-extrabold text-[22px] md:text-[28px] text-white tracking-tight m-0 mt-2">
              {app.name}
              <span className="text-soft font-semibold"> · {t(`apps.${app.id}.tagline`)}</span>
            </h3>
            <p className="text-soft text-[14px] md:text-[15px] leading-[1.65] m-0 mt-3">{t(`apps.${app.id}.body`)}</p>
            <ul className="list-none p-0 m-0 mt-4 flex flex-wrap gap-2">
              {facts.map((f) => (
                <li key={f} className="rounded-full border border-line-soft px-3 py-1.5 text-[12px] text-soft">
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 lg:shrink-0">
            <a
              href={app.url}
              target="_blank"
              rel="noopener"
              onClick={() => trackEvent("lab_app_open", { app: app.id, where: "home" })}
              className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-[18px] py-[11px] text-[13px] font-semibold text-white whitespace-nowrap hover:bg-white/10 transition-colors"
            >
              {t("open")} <span aria-hidden="true">↗</span>
            </a>
            <Link href={`/showcases/${app.showcaseSlug}`} className="group inline-flex items-center gap-2 max-sm:min-h-8 text-[12px] font-bold text-accent whitespace-nowrap">
              {t("story")}{" "}
              <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>

        <LabStage key={app.id} app={app} where="home" />
      </div>

      {/* Back to the funnel */}
      <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-5 text-center">
        <p className="text-white text-[15px] md:text-[17px] font-medium m-0">{t("bridge")}</p>
        <Btn variant="primary" onClick={goStart}>
          {t("bridge_cta")} <span className="text-[12px] opacity-80">→</span>
        </Btn>
      </div>
    </section>
  );
}
