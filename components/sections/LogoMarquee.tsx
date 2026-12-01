"use client";

import { useTranslations } from "next-intl";

/**
 * Two rows under the hero: "Shipped" (teams we built for) and "Works with"
 * (tools we connect to). Kept apart on purpose: a client and a vendor are not
 * the same kind of proof, and we never call a tool a partner.
 *
 * ── Rules ──────────────────────────────────────────────────────────────────
 * SHIPPED: only products we actually built. Add a `src` when the client's mark
 * is in `public/logos/`; without one the name renders as text.
 * WORKS_WITH: plain names only, no borrowed logos.
 */
type Shipped = { name: string; src?: string; sizeClass?: string };

const SHIPPED: Shipped[] = [
  { name: "Epidom", src: "/logos/epidom.svg" },
  { name: "Expeditop", src: "/logos/expeditop.svg" },
  { name: "ACTE" },
  { name: "The Lead Agent", src: "/logos/the-lead-agent.svg" },
  { name: "Serrurier Paris Express", src: "/logos/serrurier-paris-express.svg", sizeClass: "h-8" },
  { name: "GLVitr'Clean", src: "/logos/glvitr-clean.svg", sizeClass: "h-8" },
];

const WORKS_WITH = ["Stripe", "Notion", "Google Sheets", "Airtable", "Slack", "WhatsApp", "Claude"];

const ROW_LABEL =
  "shrink-0 w-full sm:w-[150px] font-pixel text-[10px] tracking-[0.15em] text-muted uppercase";

export function LogoMarquee() {
  const t = useTranslations("Marquee");

  return (
    <section className="border-t border-white/10 py-10" aria-label={t("heading")}>
      <div className="max-w-max-w mx-auto px-page-x flex flex-col gap-7">
        <div className="flex flex-col sm:flex-row sm:items-center gap-x-6 gap-y-4">
          <h2 className={`${ROW_LABEL} m-0`}>{t("shipped")}</h2>
          <ul className="list-none p-0 m-0 flex flex-wrap items-center gap-x-9 gap-y-5">
            {SHIPPED.map((logo) => (
              <li key={logo.name} className="flex h-9 items-center">
                {logo.src ? (
                  // Plain <img>: variable-aspect SVG logos render at a uniform
                  // height with natural width; next/image would force one ratio.
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={logo.src}
                    alt={logo.name}
                    loading="lazy"
                    decoding="async"
                    style={{ filter: "brightness(0) invert(1)" }}
                    className={`${logo.sizeClass ?? "h-7"} w-auto max-w-[180px] object-contain opacity-75`}
                  />
                ) : (
                  <span className="font-sans font-extrabold text-[20px] tracking-[0.04em] text-white/75">{logo.name}</span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-x-6 gap-y-3">
          <h2 className={`${ROW_LABEL} m-0`}>{t("works_with")}</h2>
          <ul className="list-none p-0 m-0 flex flex-wrap items-center gap-x-7 gap-y-2">
            {WORKS_WITH.map((name) => (
              <li key={name} className="font-sans font-semibold text-[15px] text-soft">
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
