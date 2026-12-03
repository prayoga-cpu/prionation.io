"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import { m } from "framer-motion";
import { SectionHead, Btn } from "../ui/Atoms";
import { Link } from "@/i18n/routing";
import { staggerSlow, fadeUp } from "@/lib/motion";
import { ShowcaseSlideshow } from "../ui/ShowcaseSlideshow";
import { trackEvent } from "@/lib/analytics/events";

type CaseData = {
  name: string;
  geo: string;
  tag: string;
  year: string;
  body: string;
};

// Index-aligned with messages/*.json → SelectedWork.cases. The first FEATURED
// cases lead the section as large cards with a quote (SelectedWork.featured,
// same order); the rest follow as "More builds" tiles.
const CASE_SLUGS = ["epidom", "expeditop", "acte", "the-lead-agent", "serrurier-paris-express", "glvitr-clean"];
const FEATURED = 2;

type FeaturedData = { kicker: string; quote: string; by: string };
type Stat = { value: string; label: string };
// null = no public demo. The Expeditop demo is the live marketplace at
// www.expeditop.fr, which leads its slideshow.
// Epidom's demo is its read-only live demo café on epidom.fr (the old
// epidom-eight.vercel.app deployment was paused when Epidom moved hosting).
const CASE_DEMOS: (string | null)[] = [
  "https://www.epidom.fr/@your-cafe",
  "https://www.expeditop.fr/",
  "https://acte-web.vercel.app/",
  "https://lead-agent-lac.vercel.app/",
  "https://serrurier-paris-theta.vercel.app/",
  "https://www.glvitr-clean.com/",
];

function CaseTile({
  c, slug, demo, viewLabel, demoLabel,
}: {
  c: CaseData; slug: string; demo: string | null; viewLabel: string; demoLabel: string;
}) {
  return (
    <m.div
      variants={fadeUp}
      whileHover={{ y: -8, transition: { type: "spring", stiffness: 320, damping: 22 } }}
      className="bg-card rounded-[24px] p-5 md:p-6 flex flex-col gap-4 min-h-[380px] h-full relative overflow-hidden isolate border border-line transition-colors duration-300 hover:bg-card-soft hover:border-soft hover:shadow-[0_24px_50px_rgba(0,0,0,0.5)] group"
    >
      {/* primary CTA → internal case study, stretched over the whole card (keeps
          ranking signals on our own domain); demo link below opts out via z-index */}
      <Link href={`/showcases/${slug}`} aria-label={`${c.name} — ${viewLabel}`} className="absolute inset-0 z-20 rounded-[24px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent" />

      <div className="flex justify-between items-start gap-3">
        <span className="font-pixel text-[8px] md:text-[9px] tracking-[0.15em] text-accent uppercase">{c.tag}</span>
        <span className="text-muted font-pixel text-[8px] md:text-[9px] tracking-[0.15em]">{c.year}</span>
      </div>
      {/* 16:10, the shape of the public/work frames, so each shows whole */}
      <div className="rounded-xl aspect-[16/10] shrink-0 relative overflow-hidden bg-card-soft border border-line-soft">
        <ShowcaseSlideshow slug={slug} alt={c.name} sizes="(min-width: 1024px) 33vw, 100vw" className="transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 z-10 pointer-events-none" />
      </div>
      <div className="flex flex-col gap-1.5">
        <div className="font-sans font-extrabold text-[18px] md:text-[20px] text-white tracking-tight uppercase">{c.name}</div>
        <div className="font-pixel text-[8px] md:text-[9px] tracking-[0.16em] text-muted uppercase">{c.geo}</div>
      </div>
      <p className="text-soft text-[13px] md:text-[14px] leading-[1.5] md:leading-[1.6] line-clamp-3 md:line-clamp-none mb-2 md:mb-0">{c.body}</p>
      <div className="mt-auto pt-2 md:pt-4 flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 text-[11px] max-sm:text-[12px] md:text-[12px] font-bold text-accent">
          {viewLabel}{" "}
          <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover:translate-x-1">→</span>
        </span>
        {demo && (
          <a
            href={demo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${c.name} — ${demoLabel}`}
            className="relative z-30 inline-flex items-center gap-1 text-[10px] max-sm:text-[12px] md:text-[11px] font-semibold text-muted hover:text-white transition-colors max-sm:p-2 max-sm:-m-2"
          >
            {demoLabel} <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </m.div>
  );
}

function MobileCarousel({ children }: { children: React.ReactNode[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  // One crawlable copy only — a snap-scroll carousel of the real cards. (Was
  // cloning the set 15× = 45 duplicate DOM nodes, which bloated crawl budget.)
  return (
    <div
      ref={scrollRef}
      className="relative w-[100vw] -ml-[var(--page-x)] flex overflow-x-auto snap-x snap-mandatory md:hidden mt-4 py-4 scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
      style={{ scrollPaddingLeft: "var(--page-x)" }}
    >
      <div className="flex gap-4 px-[var(--page-x)] w-max">
        {children.map((child, i) => (
          <m.div
            key={i}
            className="snap-start shrink-0 w-[280px] h-[440px] origin-left"
            initial={{ scale: 0.85, opacity: 0.35 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ root: scrollRef, amount: 0.75 }}
            transition={{ type: "spring", stiffness: 350, damping: 30 }}
          >
            {child}
          </m.div>
        ))}
        {/* Spacer to allow the final item to snap properly */}
        <div className="w-[var(--page-x)] shrink-0" />
      </div>
    </div>
  );
}

/* Lead case: the picture, one line of fact, and the client's own words. Only
   confirmed quotes and numbers go in messages/*.json → SelectedWork.featured. */
function FeaturedCase({
  c, f, slug, demo, viewLabel, demoLabel,
}: {
  c: CaseData; f: FeaturedData; slug: string; demo: string | null; viewLabel: string; demoLabel: string;
}) {
  return (
    <m.article
      variants={fadeUp}
      className="bg-card rounded-[24px] p-5 md:p-7 flex flex-col gap-5 border border-line h-full"
    >
      <div className="rounded-xl aspect-[16/10] shrink-0 relative overflow-hidden bg-card-soft border border-line-soft">
        <ShowcaseSlideshow slug={slug} alt={c.name} sizes="(min-width: 768px) 50vw, 100vw" />
      </div>
      <div>
        <h3 className="font-sans font-extrabold text-[22px] md:text-[26px] text-white tracking-tight uppercase m-0">{c.name}</h3>
        <div className="font-pixel text-[9px] tracking-[0.16em] text-accent uppercase mt-1.5">{f.kicker}</div>
      </div>
      <p className="text-white text-[15px] md:text-[17px] leading-[1.55] font-medium m-0">{c.body}</p>
      <figure className="m-0 border-l-2 border-accent pl-5">
        <blockquote className="m-0 text-soft text-[14px] md:text-[15px] leading-[1.65]">“{f.quote}”</blockquote>
        <figcaption className="mt-3 text-[12px] md:text-[13px] text-muted font-semibold">{f.by}</figcaption>
      </figure>
      <div className="mt-auto pt-2 flex items-center justify-between gap-3">
        <Link href={`/showcases/${slug}`} className="group inline-flex items-center gap-2 text-[12px] font-bold text-accent max-sm:p-2 max-sm:-m-2">
          {viewLabel}{" "}
          <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover:translate-x-1">→</span>
        </Link>
        {demo && (
          <a
            href={demo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${c.name} — ${demoLabel}`}
            className="inline-flex items-center gap-1 text-[11px] max-sm:text-[12px] font-semibold text-muted hover:text-white transition-colors max-sm:p-2 max-sm:-m-2"
          >
            {demoLabel} <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </m.article>
  );
}

export function SelectedWork() {
  const t = useTranslations("SelectedWork");
  const cases = t.raw("cases") as CaseData[];
  const featured = t.raw("featured") as FeaturedData[];
  const stats = t.raw("stats") as Stat[];

  const moreCards = cases.slice(FEATURED).map((c, i) => (
    <CaseTile key={i} c={c} slug={CASE_SLUGS[i + FEATURED]} demo={CASE_DEMOS[i + FEATURED]} viewLabel={t("view_project")} demoLabel={t("live_demo")} />
  ));

  const goStart = () => {
    trackEvent("proof_cta_click");
    window.location.hash = "engage?tab=diagnostic";
    document.getElementById("engage")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="selected-work" className="relative px-page-x py-14 sm:py-[140px] max-w-max-w mx-auto">
      <SectionHead n="04" label={t("label")} title={t("title")} link={t("link")} linkHref="/showcases" />

      {/* Lead cases, with quotes */}
      <m.div
        variants={staggerSlow}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="grid grid-cols-1 md:grid-cols-2 gap-5"
      >
        {cases.slice(0, FEATURED).map((c, i) => (
          <FeaturedCase key={c.name} c={c} f={featured[i]} slug={CASE_SLUGS[i]} demo={CASE_DEMOS[i]} viewLabel={t("view_project")} demoLabel={t("live_demo")} />
        ))}
      </m.div>

      {/* More builds */}
      <h3 className="font-pixel text-[10px] tracking-[0.15em] text-muted uppercase mt-16 mb-0">{t("more_label")}</h3>
      <m.div
        variants={staggerSlow}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="hidden md:grid md:grid-cols-2 gap-5 mt-6"
      >
        {moreCards}
      </m.div>
      <MobileCarousel>{moreCards}</MobileCarousel>

      {/* Stats + the next step */}
      <dl className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-[1px] bg-line rounded-[20px] overflow-hidden border border-line m-0">
        {stats.map((s) => (
          <div key={s.label} className="bg-card p-6 md:p-7 flex flex-col-reverse gap-2">
            <dt className="text-soft text-[14px] leading-[1.5]">{s.label}</dt>
            <dd className="m-0 font-sans font-extrabold text-white text-[34px] md:text-[42px] tracking-[-0.03em] leading-none">{s.value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-10 flex justify-center">
        <Btn variant="primary" onClick={goStart}>
          {t("cta")} <span className="text-[12px] opacity-80">→</span>
        </Btn>
      </div>
    </section>
  );
}
