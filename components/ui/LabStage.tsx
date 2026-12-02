"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ShowcaseSlideshow } from "./ShowcaseSlideshow";
import { trackEvent } from "@/lib/analytics/events";
import type { LabApp } from "@/lib/content/lab";

/**
 * Preview stage for one of our own apps: its screenshots, and on tablets and
 * computers a button that swaps them for the live app in an iframe.
 *
 * The iframe is only created on request, so the app costs nothing on page load
 * and the visitor stays on this site. Phones get the screenshots and the
 * "open the app" link next to the stage instead: an app inside a scrolling page
 * traps the scroll on a small screen.
 */
export function LabStage({ app, where }: { app: LabApp; where: "home" | "showcase" }) {
  const t = useTranslations("Lab");
  const [live, setLive] = useState(false);

  const start = () => {
    trackEvent("lab_embed_load", { app: app.id, where });
    setLive(true);
  };

  return (
    <div className="rounded-[20px] border border-line bg-card overflow-hidden">
      {/* Screenshots keep the 16:10 shape of the frames. The live app gets a
          fixed, taller box so it stays usable in the narrow article column. */}
      <div className={`relative bg-card-soft ${live ? "h-[min(78vh,700px)] min-h-[520px]" : "aspect-[16/10]"}`}>
        {live ? (
          <iframe
            src={app.embedUrl}
            title={t("frame_title", { name: app.name })}
            allow="clipboard-read; clipboard-write"
            referrerPolicy="strict-origin-when-cross-origin"
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <ShowcaseSlideshow
            slug={app.showcaseSlug}
            alt={t(`apps.${app.id}.image_alt`)}
            sizes="(min-width: 1280px) 1100px, 100vw"
          />
        )}
      </div>

      {/* Stage bar. The live button is for tablets and computers; phones get
          the link to the app (on the homepage it sits next to the stage). */}
      <div className={`${where === "home" ? "hidden md:flex" : "flex"} items-center justify-between gap-4 px-5 py-3.5 border-t border-line`}>
        <span className="hidden md:block text-muted text-[12px] leading-snug">
          {live ? t("live_hint") : t("try_hint")}
        </span>
        <div className="flex items-center gap-5 shrink-0">
          {where === "showcase" && (
            <a
              href={app.url}
              target="_blank"
              rel="noopener"
              onClick={() => trackEvent("lab_app_open", { app: app.id, where })}
              className="text-[12px] font-semibold text-soft hover:text-white transition-colors"
            >
              {t("open")} <span aria-hidden="true">↗</span>
            </a>
          )}
          {live ? (
            <button
              type="button"
              onClick={() => setLive(false)}
              className="hidden md:inline-flex text-[12px] font-semibold text-soft hover:text-white transition-colors cursor-pointer"
            >
              {t("close")}
            </button>
          ) : (
            <button
              type="button"
              onClick={start}
              className="hidden md:inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-[12px] font-semibold text-white hover:bg-accent/90 transition-colors cursor-pointer"
            >
              <span aria-hidden="true" className="text-[9px]">▶</span> {t("try")}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
