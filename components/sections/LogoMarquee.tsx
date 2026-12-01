"use client";

import { useTranslations } from "next-intl";

/**
 * Two rows under the hero: "Shipped" (teams we built for) and "Works with"
 * (tools we connect to). Kept apart on purpose: a client and a vendor are not
 * the same kind of proof, and we never call a tool a partner.
 *
 * ── Rules ──────────────────────────────────────────────────────────────────
 * SHIPPED: only products we actually built, with the client's own mark from
 * `public/logos/` (ACTE is its wordmark as rendered on acte-web.vercel.app).
 * WORKS_WITH: tools an operations team already uses. Marks are single-colour
 * white SVGs in `public/logos/works-with/`, recoloured from worldvectorlogo.com
 * (badge-style icons are knocked out with a mask so the glyph stays readable).
 * `label` shows the name next to a mark that is an icon without its wordmark.
 */
type Shipped = { name: string; src?: string; sizeClass?: string };

const SHIPPED: Shipped[] = [
  { name: "Epidom", src: "/logos/epidom.svg" },
  { name: "Expeditop", src: "/logos/expeditop.svg" },
  { name: "ACTE", src: "/logos/acte.png", sizeClass: "h-8" },
  { name: "The Lead Agent", src: "/logos/the-lead-agent.svg" },
  { name: "Serrurier Paris Express", src: "/logos/serrurier-paris-express.svg", sizeClass: "h-8" },
  { name: "GLVitr'Clean", src: "/logos/glvitr-clean.svg", sizeClass: "h-8" },
];

type Tool = { name: string; file: string; label?: boolean; sizeClass?: string };

const WORKS_WITH: Tool[] = [
  { name: "Excel", file: "excel", label: true },
  { name: "Google Sheets", file: "google-sheets", label: true },
  { name: "Google Drive", file: "google-drive", label: true },
  { name: "Notion", file: "notion", label: true },
  { name: "Airtable", file: "airtable" },
  { name: "Slack", file: "slack" },
  { name: "WhatsApp", file: "whatsapp", label: true },
  { name: "Stripe", file: "stripe", sizeClass: "h-6" },
  { name: "PayPal", file: "paypal" },
  { name: "QuickBooks", file: "quickbooks", label: true },
  { name: "Xero", file: "xero", sizeClass: "h-7" },
  { name: "Shopify", file: "shopify", label: true },
  { name: "HubSpot", file: "hubspot", sizeClass: "h-6" },
  { name: "Zapier", file: "zapier", sizeClass: "h-6" },
  { name: "Claude", file: "claude", label: true },
];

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

        <div className="flex flex-col sm:flex-row sm:items-start gap-x-6 gap-y-3">
          <h2 className={`${ROW_LABEL} m-0 sm:pt-[7px]`}>{t("works_with")}</h2>
          <ul className="list-none p-0 m-0 flex flex-wrap items-center gap-x-8 gap-y-4">
            {WORKS_WITH.map((tool) => (
              <li key={tool.name} className="flex h-7 items-center gap-2 opacity-70">
                {/* Already white; the label doubles as the name, so the icon is decorative. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/logos/works-with/${tool.file}.svg`}
                  alt={tool.label ? "" : tool.name}
                  loading="lazy"
                  decoding="async"
                  className={`${tool.sizeClass ?? "h-5"} w-auto max-w-[120px] object-contain`}
                />
                {tool.label && <span className="font-sans font-semibold text-[14px] text-white">{tool.name}</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
