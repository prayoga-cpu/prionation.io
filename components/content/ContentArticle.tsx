import { type ReactNode } from "react";
import Image from "next/image";
import { templateImages } from "@/lib/content/template-images";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { TrackedLink } from "./TrackedLink";
import { Icon } from "../icons";
import { SITE_URL, ORGANIZATION_ID, WEBSITE_ID, TEAM } from "@/lib/seo/site";
import { SHOWCASE_IMAGES } from "@/lib/content/pages";
import type { PageSection, SchemaType } from "@/lib/content/pages";
import type { RelatedLink } from "@/lib/content/meta";
import { FloatingShareDesktop, FloatingShareMobile } from "./FloatingShare";
import { ArticleSidebar } from "./ArticleSidebar";
import { INTERLINKS } from "@/lib/content/interlink";
import { HUBS, UI, formatDay, hubLocale } from "@/lib/content/hubs";
import { sourcesFor } from "@/lib/content/sources";
import { SYSTEM_PAGES } from "@/lib/content/systems";
import { OwnerBridge } from "./OwnerBridge";
import { NextStepButtons } from "./NextStepButtons";
import { OWNER_TOOLS } from "@/lib/content/owner-bridge";
import { TemplateNextStep } from "./TemplateNextStep";
import { bookHref } from "@/lib/content/next-step";

type Section = { h2: string; body: string[]; table?: { head: string[]; rows: string[][] } };
type Faq = { q: string; a: string };

// schema.org has no "CaseStudy" type, and a HowTo without a step[] array is
// invalid markup. Normalise the authoring intent from pages.ts to a valid
// article type so the emitted JSON-LD passes the Rich Results Test.
const VALID_ARTICLE_TYPE: Record<SchemaType, "Article" | "TechArticle"> = {
  TechArticle: "TechArticle",
  Article: "Article",
  CaseStudy: "Article",
  HowTo: "Article",
};

function slugify(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

// ── Contextual internal links (see lib/content/interlink.ts) ─────────────────
const INTERLINK_CLS =
  "text-accent underline decoration-accent/30 underline-offset-2 hover:decoration-accent transition-colors";

function isLetter(ch: string | undefined) {
  return !!ch && /\p{L}/u.test(ch);
}

// Boundary-aware, case-insensitive index of `phrase` in `text` (avoids matching
// inside a longer word). Returns -1 if absent.
function findPhrase(text: string, phrase: string): number {
  const lower = text.toLowerCase();
  const p = phrase.toLowerCase();
  let from = 0;
  for (;;) {
    const idx = lower.indexOf(p, from);
    if (idx === -1) return -1;
    const before = idx > 0 ? text[idx - 1] : undefined;
    const after = idx + p.length < text.length ? text[idx + p.length] : undefined;
    if (!isLetter(before) && !isLetter(after)) return idx;
    from = idx + 1;
  }
}

// Wrap the earliest unused interlink term in a <Link>, then recurse on the rest.
// `used` is shared across the whole article so each target is linked only once.
function renderWithLinks(
  text: string,
  links: { href: string; phrases: string[] }[],
  used: Set<string>,
): ReactNode[] {
  let best: { start: number; end: number; href: string } | null = null;
  for (const l of links) {
    if (used.has(l.href)) continue;
    for (const phrase of l.phrases) {
      const idx = findPhrase(text, phrase);
      if (idx !== -1 && (best === null || idx < best.start)) {
        best = { start: idx, end: idx + phrase.length, href: l.href };
      }
    }
  }
  if (!best) return [text];
  used.add(best.href);
  return [
    text.slice(0, best.start),
    <Link key={best.href} href={best.href} className={INTERLINK_CLS}>
      {text.slice(best.start, best.end)}
    </Link>,
    ...renderWithLinks(text.slice(best.end), links, used),
  ];
}

export function ContentArticle({
  section,
  slug,
  schemaType,
  related,
  datePublished,
  dateModified,
  intro,
  sections,
  faq,
  widget,
  quote,
}: {
  section: PageSection;
  slug: string;
  schemaType: SchemaType;
  related: RelatedLink[];
  datePublished?: string;
  dateModified?: string;
  // Article bodies are passed as props (not via next-intl) so the large
  // cluster copy is not serialized into every page's client bundle. See
  // i18n/request.ts (lightPages) and the cluster route page.tsx files.
  intro: string[];
  sections: Section[];
  faq: Faq[];
  // Optional interactive tool (framework pages); rendered after the intro.
  widget?: ReactNode;
  // Optional attributed quote (showcases); rendered after the intro.
  quote?: { text: string; name: string; role: string };
}) {
  const t = useTranslations(`Pages.${section}.${slug}`);
  const common = useTranslations("Pages.common");
  const locale = useLocale();
  const ui = UI[hubLocale(locale)];
  const sectionLabel = HUBS[hubLocale(locale)][section].label;
  const shownDate = dateModified ?? datePublished;
  // The founder leads every project and signs the articles (public on the
  // homepage team section and in the Organization JSON-LD).
  const author = TEAM[0];

  // Active interlinks for this locale, minus any self-link to the current page.
  const interlinks = INTERLINKS.map((l) => ({
    href: l.href,
    phrases: l.phrases[locale] ?? [],
  })).filter((l) => l.phrases.length > 0 && l.href !== `/${section}/${slug}`);
  const linkUsed = new Set<string>();

  const h1 = t("h1");

  // Free files and free tools: people came to use them, so they come first.
  const ownerTool = section === "frameworks" && OWNER_TOOLS.has(slug);
  const toolFirst = section === "templates" || ownerTool;

  const canonical = `${SITE_URL}/${locale}/${section}/${slug}`;
  const showcaseImages = section === "showcases" ? SHOWCASE_IMAGES[slug] : undefined;

  // Systems pages: a real screen of the system, and the service it sells.
  const system = section === "systems" ? SYSTEM_PAGES[slug] : undefined;

  // Template pages: the pictures of the workbook shown on the page.
  const pictures = section === "templates" ? templateImages(slug, locale) : [];

  // Primary sources the text cites (lib/content/sources.ts).
  const sources = sourcesFor(section, slug, locale);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": VALID_ARTICLE_TYPE[schemaType],
    headline: h1,
    description: t("metaDescription"),
    // Showcase Articles carry their real owned case image(s) (public/work/*) —
    // a list when the showcase has several; every other section falls back to
    // the site og.png. Map lives in lib/content/pages.ts (single source shared
    // with the homepage SelectedWork tiles and /start).
    image: showcaseImages
      ? showcaseImages.length > 1
        ? showcaseImages.map((p) => `${SITE_URL}${p}`)
        : `${SITE_URL}${showcaseImages[0]}`
      : pictures.length
        ? pictures.map((p) => `${SITE_URL}${p.src}`)
        : `${SITE_URL}${system?.image ?? "/og.png"}`,
    inLanguage: locale,
    ...(datePublished ? { datePublished } : {}),
    ...(dateModified ? { dateModified } : {}),
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "[data-summary]"],
    },
    mainEntityOfPage: canonical,
    // Reference the shared Organization/WebSite nodes (emitted site-wide in
    // components/JsonLd.tsx) by @id instead of re-declaring anonymous copies.
    // The publisher logo lives on that single Organization node; engines merge
    // the @id-matched blocks across the page into one entity.
    isPartOf: { "@id": WEBSITE_ID },
    author: {
      "@type": "Person",
      name: author.name,
      jobTitle: author.jobTitle,
      url: author.linkedin,
      sameAs: [author.linkedin],
      worksFor: { "@id": ORGANIZATION_ID },
    },
    publisher: { "@id": ORGANIZATION_ID },
    ...(sources.length
      ? { citation: sources.map((s) => ({ "@type": "CreativeWork", name: s.title, url: s.url })) }
      : {}),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  // Only our own public price goes in an Offer: the prices quoted in the text
  // belong to other companies.
  const serviceSchema = system && {
    "@context": "https://schema.org",
    "@type": "Service",
    name: t("navLabel"),
    serviceType: system.serviceType,
    description: t("metaDescription"),
    url: canonical,
    provider: { "@id": ORGANIZATION_ID },
    areaServed: ["France", "Australia", "Southeast Asia"],
    offers: { "@type": "Offer", name: "Blueprint Sprint", price: "300", priceCurrency: "EUR", url: `${SITE_URL}/${locale}/blueprint-sprint` },
  };

  const shortTitle = h1.split("·")[0].split(":")[0].trim();

  // 4-level breadcrumb mirroring the visual nav below, with real human-readable
  // names and absolute localized URLs (Home / hub / section / this page).
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: ui.home, item: `${SITE_URL}/${locale}` },
      { "@type": "ListItem", position: 2, name: sectionLabel, item: `${SITE_URL}/${locale}/${section}` },
      { "@type": "ListItem", position: 3, name: shortTitle, item: canonical },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      {/* Guard empty mainEntity → invalid JSON-LD. NB: Google deprecated FAQ rich
          results 2026-05-07; kept for AI Overviews / answer engines, not SERP. */}
      {faq.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {serviceSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      )}

      <main className="px-page-x pt-24 sm:pt-[130px] pb-14 sm:pb-[120px]">
        {/* Breadcrumb mirrors the URL and the BreadcrumbList above: Home / Section / Title */}
        <nav className="flex items-center flex-wrap gap-1.5 text-[12px] text-muted mb-6 sm:mb-10 font-sans" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-white transition-colors">{ui.home}</Link>
          <span aria-hidden="true" className="opacity-40">/</span>
          <Link href={`/${section}`} className="hover:text-white transition-colors">
            {sectionLabel}
          </Link>
          <span aria-hidden="true" className="opacity-40">/</span>
          <span className="text-soft truncate max-w-[28ch]" aria-current="page">{shortTitle}</span>
        </nav>

        {/* 3-column: desktop share | article | sidebar */}
        <div className="flex gap-10 xl:gap-14 max-w-[1280px] mx-auto">

          {/* Left: desktop-only sticky share */}
          <FloatingShareDesktop title={h1} />

          {/* Center: article body */}
          <article className="flex-1 min-w-0 max-w-[740px]">
            <div className="font-pixel text-[10px] tracking-[0.15em] text-accent uppercase mb-4">
              {t("badge")}
            </div>

            <h1 className="font-sans font-extrabold text-[20px] sm:text-[clamp(28px,3.8vw,46px)] leading-[1.07] tracking-[-0.03em] text-white mb-6">
              {h1}
            </h1>

            {/* Visible freshness + who wrote it (matches dateModified / author in the JSON-LD). */}
            {shownDate && (
              <p className="text-[12px] text-muted font-sans -mt-3 mb-5 sm:mb-6">
                {ui.updated} <time dateTime={shownDate}>{formatDay(shownDate, locale)}</time> · {ui.by}{" "}
                <a href={author.linkedin} target="_blank" rel="noopener noreferrer author" className="text-soft underline decoration-line-soft underline-offset-2 hover:text-white">
                  {author.name}
                </a>
                , {ui.founder}
              </p>
            )}

            {/* Mobile-only inline share bar */}
            <FloatingShareMobile title={h1} />

            {/* TL;DR */}
            <div role="note" aria-label={ui.summary} data-summary className="bg-card border border-line-soft rounded-[20px] p-4 sm:p-6 md:p-7 mb-8 sm:mb-12">
              <div className="font-pixel text-[8px] tracking-[0.15em] text-muted uppercase mb-2">{ui.summary}</div>
              <p className="text-soft text-[15px] md:text-[16px] leading-[1.7]">{t("tldr")}</p>
            </div>

            {/* The free file or tool, then what it cannot do. */}
            {toolFirst && widget && (
              <div className="mb-8 sm:mb-12">
                {widget}
                <TemplateNextStep section={section} slug={slug} locale={locale} />
              </div>
            )}

            {/* Systems pages answer a buying search: a next step before the reading,
                then a real screen of a system we built. */}
            {system && (
              <>
                <div className="-mt-3 mb-8 sm:-mt-6 sm:mb-10 flex flex-wrap items-center gap-x-5 gap-y-2">
                  <TrackedLink
                    href={bookHref("quote", `${section}/${slug}`)}
                    event="guide_cta_click"
                    params={{ section, slug, locale, place: "top" }}
                    className="inline-flex items-center gap-2 px-5 h-10 rounded-full bg-accent text-white font-sans font-semibold text-[14px] hover:bg-accent/90 transition-colors"
                  >
                    {common("ctaButton")} <span aria-hidden="true" className="text-[12px] opacity-80">→</span>
                  </TrackedLink>
                  <span className="text-muted text-[13px] leading-snug">{ui.sidebarCta}</span>
                </div>
                <figure className="m-0 mb-8 sm:mb-12">
                  <Image
                    src={system.image}
                    alt={system.alt[hubLocale(locale)]}
                    width={1280}
                    height={800}
                    sizes="(min-width: 1280px) 740px, (min-width: 640px) 90vw, 100vw"
                    className="w-full h-auto rounded-[16px] border border-line-soft"
                  />
                  <figcaption className="mt-2 text-[12px] text-muted leading-snug">
                    {system.caption[hubLocale(locale)]}{" "}
                    <Link href={system.showcase} className="text-soft underline underline-offset-2 decoration-line-soft hover:text-white">
                      {ui.readArticle}
                    </Link>
                  </figcaption>
                </figure>
              </>
            )}

            {/* Pages written for technical teams point owners to their guide. */}
            {((section === "frameworks" && !ownerTool) || section === "intelligence") && (
              <OwnerBridge from={`${section}/${slug}`} className="-mt-3 mb-8 sm:-mt-6 sm:mb-12" />
            )}

            {/* Inline table of contents */}
            {sections.length > 2 && (
              <nav className="border border-line-soft rounded-2xl p-4 sm:p-5 mb-8 sm:mb-12 bg-card/40" aria-label={ui.onThisPage}>
                <div className="font-pixel text-[8px] tracking-[0.15em] text-muted uppercase mb-3">{ui.onThisPage}</div>
                <ol className="flex flex-col gap-2 max-sm:gap-0">
                  {sections.map((s, i) => (
                    <li key={i}>
                      <a href={`#${slugify(s.h2)}`} className="flex items-center gap-2 max-sm:py-1.5 max-sm:min-h-8 text-[13px] text-soft hover:text-white transition-colors group">
                        <span className="font-pixel text-[8px] text-muted group-hover:text-accent transition-colors">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {s.h2}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            {/* Intro */}
            <div className="flex flex-col gap-4 sm:gap-5 mb-10 sm:mb-14">
              {intro.map((p, i) => (
                <p key={i} className="text-soft text-[15px] sm:text-[16px] leading-[1.7] sm:leading-[1.8]">{renderWithLinks(p, interlinks, linkUsed)}</p>
              ))}
            </div>

            {quote && (
              <figure className="mb-10 sm:mb-14 border-l-2 border-accent pl-4 sm:pl-6 py-1">
                <blockquote className="text-white text-[18px] md:text-[20px] leading-[1.6] font-medium">
                  “{quote.text}”
                </blockquote>
                <figcaption className="mt-4 text-[13px] text-muted">
                  <span className="text-soft font-semibold">{quote.name}</span> · {quote.role}
                </figcaption>
              </figure>
            )}

            {/* Optional interactive widget (framework pages) */}
            {!toolFirst && widget && <div className="mb-10 sm:mb-14">{widget}</div>}

            {/* Sections with anchor IDs */}
            <div className="flex flex-col gap-8 sm:gap-12">
              {sections.map((s, si) => (
                <section key={si} id={slugify(s.h2)} className="scroll-mt-[110px]">
                  <h2 className="font-sans font-bold text-white text-[16px] sm:text-[clamp(20px,2.6vw,28px)] tracking-[-0.02em] leading-[1.15] mb-3 sm:mb-4">
                    {s.h2}
                  </h2>
                  {/* Spreadsheet formulas have no spaces to break at. */}
                  <div className="flex flex-col gap-4 [overflow-wrap:anywhere]">
                    {s.body.map((p, i) => (
                      <p key={i} className="text-soft text-[15px] sm:text-[16px] leading-[1.7] sm:leading-[1.8]">{renderWithLinks(p, interlinks, linkUsed)}</p>
                    ))}
                  </div>
                  {s.table && (
                    // Scrolls inside its own box so a wide table never widens the page.
                    <div className="mt-4 overflow-x-auto rounded-xl border border-line-soft">
                      <table className="w-full min-w-[520px] text-left text-[13px] sm:text-[14px] leading-[1.5]">
                        <thead>
                          <tr className="bg-card">
                            {s.table.head.map((h, i) => (
                              <th key={i} scope="col" className="px-3 py-2.5 font-semibold text-white align-bottom">{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {s.table.rows.map((row, ri) => (
                            <tr key={ri} className="border-t border-line-soft">
                              {row.map((cell, ci) =>
                                ci === 0 ? (
                                  <th key={ci} scope="row" className="px-3 py-2.5 font-medium text-white align-top">{cell}</th>
                                ) : (
                                  <td key={ci} className="px-3 py-2.5 text-soft align-top">{cell}</td>
                                ),
                              )}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                  {(((section === "guides" || section === "systems") && si === 1) || (toolFirst && si === sections.length - 1)) && (
                    <p className="mt-5 border-l-2 border-accent pl-3 sm:pl-4 text-soft text-[14px] leading-[1.6]">
                      {common("midCtaText")}{" "}
                      <TrackedLink
                        href={bookHref("quote", `${section}/${slug}`)}
                        event="guide_cta_click"
                        params={{ section, slug, locale, place: "mid" }}
                        className="text-white font-semibold underline underline-offset-4 decoration-accent hover:text-accent transition-colors"
                      >
                        {common("midCtaLink")} →
                      </TrackedLink>
                    </p>
                  )}
                </section>
              ))}
            </div>

            {/* Related links */}
            {related.length > 0 && (
              <div className="mt-10 sm:mt-14 flex flex-wrap gap-2 sm:gap-3">
                {related.map((r) => (
                  <Link key={r.href} href={r.href} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-line-soft text-soft text-[13px] hover:text-white hover:border-soft transition-colors">
                    {r.label} <span aria-hidden="true">→</span>
                  </Link>
                ))}
              </div>
            )}

            {/* FAQ */}
            <div className="mt-12 sm:mt-20">
              <h2 className="font-sans font-extrabold text-white text-[16px] sm:text-[clamp(22px,2.8vw,32px)] tracking-[-0.02em] mb-4 sm:mb-8">
                {common("faqTitle")}
              </h2>
              <div className="flex flex-col gap-2 sm:gap-3">
                {faq.map((f, i) => (
                  <details key={i} className="group bg-card border border-line-soft rounded-2xl px-4 py-3 sm:px-6 sm:py-5 transition-colors duration-fast hover:border-soft open:border-accent/40">
                    <summary className="flex items-center justify-between gap-4 max-sm:py-3 max-sm:-my-3 cursor-pointer list-none font-sans font-semibold text-white text-[15px] md:text-[16px] leading-snug">
                      {f.q}
                      <Icon name="chevron-down" size={18} className="shrink-0 text-muted transition-transform duration-fast group-open:rotate-180 group-open:text-accent" />
                    </summary>
                    <p className="text-soft text-[14px] md:text-[15px] leading-[1.7] mt-4">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>

            {/* Sources: the primary pages behind the figures and quotes above. */}
            {sources.length > 0 && (
              <section aria-labelledby="sources-title" className="mt-10 sm:mt-14">
                <h2 id="sources-title" className="font-sans font-bold text-white text-[16px] sm:text-[20px] tracking-[-0.01em] mb-3">
                  {ui.sources}
                </h2>
                <ol className="list-decimal pl-5 m-0 flex flex-col gap-1.5 text-soft text-[13px] sm:text-[14px] leading-[1.6]">
                  {sources.map((s) => (
                    <li key={s.url}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-accent underline decoration-accent/30 underline-offset-2 hover:decoration-accent">
                        {s.title}
                      </a>
                      , {s.publisher}
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {/* About the author: a named, real person behind the article. */}
            <aside aria-label={ui.aboutAuthor} className="mt-10 sm:mt-14 border-t border-line-soft pt-5 sm:pt-6">
              <div className="font-pixel text-[8px] tracking-[0.15em] text-muted uppercase mb-2">{ui.aboutAuthor}</div>
              <p className="text-soft text-[13px] sm:text-[14px] leading-[1.7] m-0">
                {ui.authorBio}{" "}
                <a href={author.linkedin} target="_blank" rel="noopener noreferrer author" className="text-accent underline decoration-accent/30 underline-offset-2 hover:decoration-accent">
                  LinkedIn
                </a>
              </p>
            </aside>

            {/* CTA */}
            <div className="mt-8 sm:mt-12 bg-card border border-accent/30 rounded-[24px] p-5 sm:p-8 md:p-10 text-center bg-[radial-gradient(circle_at_50%_0%,rgba(88,101,242,0.1)_0%,transparent_70%)]">
              <h2 className="font-sans font-extrabold text-white text-[16px] sm:text-[clamp(20px,2.6vw,28px)] tracking-[-0.02em] mb-3">
                {common("ctaTitle")}
              </h2>
              <p className="text-soft text-[14px] leading-[1.7] max-w-[48ch] mx-auto mb-7">
                {common("ctaBody")}
              </p>
              <NextStepButtons from={`${section}/${slug}`} place="end" className="justify-center" />
            </div>
          </article>

          {/* Right: sidebar */}
          <ArticleSidebar section={section} currentSlug={slug} />
        </div>
      </main>
    </>
  );
}
