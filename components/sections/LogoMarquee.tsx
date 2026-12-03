"use client";

import { useTranslations } from "next-intl";

/**
 * Two marquees under the hero, moving in opposite directions: "Shipped" (teams
 * we built for) and "Works with" (tools an operations team already uses). Kept
 * apart on purpose: a client and a tool are not the same kind of proof, and we
 * never call a tool a partner.
 *
 * ── Logo files ─────────────────────────────────────────────────────────────
 * Everything is in `public/logos/mono/`: flat white vectors with a tight
 * viewBox and NO <filter> and no CSS filter. Filters are rasterised at 1x on
 * phones, which is what made the first version blurry. `ratio` is each file's
 * width / height (from its viewBox) and drives the sizing below, so adding a
 * logo means: drop the white SVG in, add its ratio here.
 * Tool marks come from worldvectorlogo.com, recoloured; ACTE is its wordmark as
 * rendered on acte-web.vercel.app (a PNG at 8x, the site has no logo file).
 */
type Mark = { name: string; file: string; ratio: number };

/* Clients. A group of two is a lockup of connected products, joined by "×". */
const SHIPPED: Mark[][] = [
  [{ name: "Epidom", file: "epidom.svg", ratio: 2.993 }],
  [
    { name: "Expeditop", file: "expeditop.svg", ratio: 4.118 },
    { name: "Expedion", file: "expedion.svg", ratio: 5.719 },
  ],
  [{ name: "ACTE", file: "acte.png", ratio: 2.438 }],
  [{ name: "The Lead Agent", file: "the-lead-agent.svg", ratio: 5.448 }],
  [{ name: "Serrurier Paris Express", file: "serrurier-paris-express.svg", ratio: 3.922 }],
  [{ name: "GLVitr'Clean", file: "glvitr-clean.svg", ratio: 4.323 }],
];

const WORKS_WITH: Mark[] = [
  { name: "Excel", file: "excel.svg", ratio: 1 },
  { name: "Google Sheets", file: "google-sheets.svg", ratio: 0.738 },
  { name: "Google Drive", file: "google-drive.svg", ratio: 1.153 },
  { name: "Notion", file: "notion.svg", ratio: 0.961 },
  { name: "Airtable", file: "airtable.svg", ratio: 1.193 },
  { name: "Slack", file: "slack.svg", ratio: 0.998 },
  { name: "WhatsApp", file: "whatsapp.svg", ratio: 0.996 },
  { name: "Stripe", file: "stripe.svg", ratio: 1 },
  { name: "PayPal", file: "paypal.svg", ratio: 0.854 },
  { name: "QuickBooks", file: "quickbooks.svg", ratio: 1 },
  { name: "Xero", file: "xero.svg", ratio: 1 },
  { name: "Shopify", file: "shopify.svg", ratio: 0.881 },
  { name: "HubSpot", file: "hubspot.svg", ratio: 0.956 },
  { name: "Zapier", file: "zapier.svg", ratio: 1 },
  { name: "Claude", file: "claude.svg", ratio: 0.999 },
];

/* Client logos have very different shapes (2.4:1 to almost 6:1). Giving them
   all the same height makes the wide ones look huge, the same width makes them
   look tiny; scaling the height by ratio^-0.42 gives each about the same visual
   weight. Rounded to whole pixels so edges land on the pixel grid. */
function logoSize(ratio: number) {
  const height = Math.round(Math.min(32, Math.max(20, 46 / Math.pow(ratio, 0.42))));
  return { height, width: Math.round(height * ratio) };
}

/* Tool marks are all near-square: one 22px box, each mark fitted inside it. */
const ICON = 22;
function iconSize(ratio: number) {
  return ratio >= 1
    ? { width: ICON, height: Math.round(ICON / ratio) }
    : { width: Math.round(ICON * ratio), height: ICON };
}

function Img({
  mark,
  size,
  alt,
  decorative = false,
}: {
  mark: Mark;
  size: { width: number; height: number };
  alt: string;
  decorative?: boolean;
}) {
  return (
    // Plain <img>: SVGs need no optimisation, and explicit width/height reserve
    // the space so the track never shifts while images load.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/logos/mono/${mark.file}`}
      alt={alt}
      aria-hidden={decorative || undefined}
      width={size.width}
      height={size.height}
      decoding="async"
      draggable={false}
      className="block max-w-none shrink-0 select-none"
      style={{ width: size.width, height: size.height }}
    />
  );
}

function ShippedItem({ group }: { group: Mark[] }) {
  return (
    <li className="flex h-10 shrink-0 items-center gap-3 pr-14 opacity-80">
      {group.map((mark, i) => (
        <span key={mark.name} className="flex items-center gap-3">
          {i > 0 && (
            <span aria-hidden="true" className="font-sans text-[15px] font-semibold text-muted">
              ×
            </span>
          )}
          <Img mark={mark} size={logoSize(mark.ratio)} alt={mark.name} />
        </span>
      ))}
    </li>
  );
}

function ToolItem({ mark }: { mark: Mark }) {
  return (
    <li className="flex h-10 shrink-0 items-center gap-2.5 pr-10 opacity-75">
      <span className="flex shrink-0 items-center justify-center" style={{ width: ICON, height: ICON }}>
        {/* The name is right next to it, so screen readers skip the mark; the
            alt text is there for crawlers. */}
        <Img mark={mark} size={iconSize(mark.ratio)} alt={`${mark.name} logo`} decorative />
      </span>
      <span className="whitespace-nowrap font-sans text-[15px] font-semibold text-white">{mark.name}</span>
    </li>
  );
}

/* One infinite row. The track holds `copies` identical sets and slides by
   exactly half its width, so `copies` must be even; only the first set is
   exposed to assistive tech and crawlers. `reverse` flips the direction. It
   pauses on hover, and with reduced motion it stops and scrolls by hand
   instead (see .pn-marquee in globals.css). */
function Marquee({
  label,
  reverse = false,
  duration,
  copies,
  children,
}: {
  label: string;
  reverse?: boolean;
  duration: number;
  copies: 2 | 4;
  children: React.ReactNode;
}) {
  const maskImage = "linear-gradient(to right, transparent 0, #000 48px, #000 calc(100% - 48px), transparent 100%)";
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-2">
      <h2 className="m-0 shrink-0 px-page-x font-pixel text-[10px] uppercase tracking-[0.15em] text-muted sm:w-[190px] sm:pr-0">
        {label}
      </h2>
      <div className="pn-marquee relative min-w-0 flex-1 overflow-hidden" style={{ maskImage, WebkitMaskImage: maskImage }}>
        <div
          className="flex w-max animate-scroll-logos hover:[animation-play-state:paused]"
          style={{ animationDuration: `${duration}s`, animationDirection: reverse ? "reverse" : "normal" }}
        >
          {Array.from({ length: copies }, (_, i) => (
            <ul key={i} aria-hidden={i > 0 ? true : undefined} className="m-0 flex shrink-0 list-none items-center p-0">
              {children}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}

export function LogoMarquee() {
  const t = useTranslations("Marquee");

  return (
    <section className="border-t border-white/10 py-9" aria-label={t("heading")}>
      <div className="mx-auto flex max-w-[1680px] flex-col gap-6 sm:gap-4">
        <Marquee label={t("shipped")} duration={70} copies={4}>
          {SHIPPED.map((group) => (
            <ShippedItem key={group[0].name} group={group} />
          ))}
        </Marquee>
        <Marquee label={t("works_with")} duration={80} copies={2} reverse>
          {WORKS_WITH.map((mark) => (
            <ToolItem key={mark.name} mark={mark} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}
