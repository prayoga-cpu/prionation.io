"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { ContentHeader } from "@/components/content/ContentHeader";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { BlueprintForm } from "@/components/sections/engage/BlueprintForm";
import { Dot } from "@/components/ui/Atoms";
import { Icon } from "@/components/icons";

type Week = { label: string; title: string; body: string };
type Fact = { label: string; title: string; body: string };
type Question = { q: string; a: string };
type Proof = { name: string; body: string; cta: string };

// Index-aligned with messages/*.json → BlueprintSprint.proof.
const PROOF_SLUGS = ["epidom", "expeditop"];

const PIXEL_LABEL = "font-pixel text-[10px] tracking-[0.15em] text-muted uppercase";

/**
 * /[locale]/blueprint-sprint — the one-job sales page for the €300 Blueprint
 * Sprint (the link target for LinkedIn Featured, posts and DMs). Every figure on
 * it comes from messages/*.json → BlueprintSprint; nothing is computed here.
 */
export function BlueprintSprintPage() {
  const t = useTranslations("BlueprintSprint");
  const weeks = t.raw("weeks") as Week[];
  const facts = t.raw("facts") as Fact[];
  const proof = t.raw("proof") as Proof[];
  const questions = t.raw("questions") as Question[];
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      <ContentHeader />
      <main className="px-page-x pt-24 sm:pt-[130px] pb-14 sm:pb-[120px]">
        <div className="max-w-[1080px] mx-auto">
          {/* Hero */}
          <div className={`${PIXEL_LABEL} flex items-center gap-2.5 mb-5`}>
            <Dot className="shadow-[0_0_10px_var(--c-accent)]" />
            {t("eyebrow")}
          </div>
          <h1 className="font-sans font-extrabold text-[clamp(32px,5vw,60px)] leading-[1.04] tracking-[-0.03em] text-white m-0 max-w-[18ch] text-balance">
            {t("title")}
          </h1>
          <div className="mt-8 max-w-[62ch]">
            <div className={`${PIXEL_LABEL} mb-2`}>{t("who_label")}</div>
            <p className="text-soft text-[17px] md:text-[19px] leading-[1.6] m-0">{t("who")}</p>
          </div>
          <a
            href="#start"
            className="mt-9 inline-flex items-center gap-2.5 rounded-full px-[22px] py-[13px] bg-white text-[#08090d] font-sans font-semibold text-sm transition-all duration-fast hover:bg-[#e6e6f0] hover:-translate-y-[1px]"
          >
            {t("form_title")} <span className="text-[12px] opacity-80">→</span>
          </a>

          {/* The two weeks */}
          <h2 className={`${PIXEL_LABEL} mt-24 mb-5`}>{t("weeks_label")}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {weeks.map((w) => (
              <div key={w.label} className="bg-card border border-line-soft rounded-[24px] p-7 md:p-8">
                <div className="font-pixel text-[10px] tracking-[0.15em] text-accent uppercase mb-4">{w.label}</div>
                <h3 className="font-sans font-extrabold text-white text-[24px] md:text-[28px] tracking-[-0.02em] leading-tight m-0">
                  {w.title}
                </h3>
                <p className="text-soft text-[15px] md:text-[16px] leading-[1.65] mt-3 mb-0">{w.body}</p>
              </div>
            ))}
          </div>

          {/* Price, what you keep, what happens next, limit */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-[1px] bg-line rounded-[24px] overflow-hidden border border-line mt-5">
            {facts.map((f) => (
              <div key={f.label} className="bg-card p-7 md:p-8">
                <div className={`${PIXEL_LABEL} mb-3`}>{f.label}</div>
                <div className="font-sans font-extrabold text-white text-[26px] md:text-[30px] tracking-[-0.02em] leading-none">
                  {f.title}
                </div>
                <p className="text-soft text-[14px] md:text-[15px] leading-[1.65] mt-3 mb-0">{f.body}</p>
              </div>
            ))}
          </div>

          {/* Proof */}
          <h2 className={`${PIXEL_LABEL} mt-24 mb-5`}>{t("proof_label")}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {proof.map((p, i) => (
              <Link
                key={p.name}
                href={`/showcases/${PROOF_SLUGS[i]}`}
                className="group bg-card border border-line-soft rounded-[24px] p-7 md:p-8 transition-colors duration-fast hover:border-soft"
              >
                <div className="font-sans font-extrabold text-white text-[20px] uppercase tracking-tight">{p.name}</div>
                <p className="text-soft text-[15px] leading-[1.6] mt-2 mb-4">{p.body}</p>
                <span className="inline-flex items-center gap-2 text-[12px] font-bold text-accent">
                  {p.cta}{" "}
                  <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover:translate-x-1">→</span>
                </span>
              </Link>
            ))}
          </div>

          {/* What buyers ask next, in people's words and in AI assistants' follow-ups */}
          <h2 className={`${PIXEL_LABEL} mt-16 sm:mt-24 mb-5`}>{t("questions_label")}</h2>
          <dl className="m-0 grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-5">
            {questions.map((item) => (
              <div key={item.q} className="bg-card border border-line-soft rounded-[16px] sm:rounded-[24px] p-3 sm:p-7">
                <dt className="font-sans font-semibold text-white text-sm sm:text-[17px] leading-snug">{item.q}</dt>
                <dd className="text-soft text-sm sm:text-[15px] leading-[1.6] m-0 mt-1.5 sm:mt-2.5">{item.a}</dd>
              </div>
            ))}
          </dl>

          {/* Form */}
          <section id="start" className="mt-24 scroll-mt-[100px]">
            <div className={`${PIXEL_LABEL} flex items-center gap-2.5 mb-4`}>
              <Dot className="shadow-[0_0_10px_var(--c-accent)]" />
              {t("form_label")}
            </div>
            <div className="bg-card rounded-[28px] p-[40px_clamp(22px,4vw,56px)] pn-ring-wrap bg-[radial-gradient(hsla(0,0%,100%,0.04)_1.2px,transparent_0)] bg-[size:22px_22px]">
              {submitted ? (
                <div className="text-center py-8 relative z-20" role="status">
                  <span className="inline-flex items-center justify-center w-[56px] h-[56px] rounded-full bg-accent text-white mb-6 shadow-[0_0_0_6px_var(--c-accent-10)]">
                    <Icon name="check-circle" size={20} />
                  </span>
                  <h2 className="font-sans font-extrabold text-[clamp(26px,3.2vw,36px)] tracking-[-0.024em] leading-[1.1] text-white m-0">
                    {t("success_title")}
                  </h2>
                  <p className="mx-auto mt-4 mb-8 max-w-[52ch] text-soft text-[15px] leading-[1.6]">{t("success_desc")}</p>
                  <Link href="/" className="text-soft font-sans font-semibold text-[13px] inline-flex items-center gap-2 hover:text-white">
                    {t("success_back")} <span aria-hidden="true" className="text-[12px] opacity-80">→</span>
                  </Link>
                </div>
              ) : (
                <>
                  <h2 className="font-sans font-extrabold text-[clamp(26px,3.2vw,38px)] tracking-[-0.024em] leading-[1.08] text-white m-0 relative z-20">
                    {t("form_title")}
                  </h2>
                  <p className="text-soft text-[15px] md:text-[16px] leading-[1.6] mt-3 mb-9 max-w-[56ch] relative z-20">
                    {t("form_desc")}
                  </p>
                  <BlueprintForm placement="blueprint-sprint" onSubmitted={() => setSubmitted(true)} />
                </>
              )}
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
