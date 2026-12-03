"use client";

import { useTranslations } from "next-intl";
import { m } from "framer-motion";
import { SectionHead } from "../ui/Atoms";
import { staggerNormal, fadeUp } from "@/lib/motion";

/* The three homepage sections that walk an owner from "my problem is serious"
   to "a better way exists": the cost of the problem, what owners try first, and
   the one-system answer. Copy lives in messages/*.json (Problem, Alternatives,
   BetterWay). */

type Item = { title: string; body: string };

/** 01 · The cost of the problem */
export function Problem() {
  const t = useTranslations("Problem");
  return (
    <section
      id="problem"
      className="px-page-x py-14 sm:py-[120px] border-y border-line bg-[radial-gradient(circle_at_50%_50%,rgba(88,101,242,0.05)_0%,transparent_70%)]"
    >
      <div className="max-w-max-w mx-auto">
        <SectionHead n="01" label={t("label")} title={t("title")} />
        <p className="text-soft text-[17px] md:text-[21px] leading-[1.6] max-w-[60ch] m-0">{t("body")}</p>
      </div>
    </section>
  );
}

/** 02 · What owners try first (and why it does not hold) */
export function Alternatives() {
  const t = useTranslations("Alternatives");
  const items = t.raw("items") as Item[];
  return (
    <section id="alternatives" className="relative px-page-x py-14 sm:py-[120px] max-w-max-w mx-auto">
      <SectionHead n="02" label={t("label")} title={t("title")} />
      <m.ol
        variants={staggerNormal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="list-none p-0 m-0 grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-5"
      >
        {items.map((it, i) => (
          <m.li
            key={it.title}
            variants={fadeUp}
            className="bg-card border border-line-soft rounded-[24px] p-4 md:p-7 flex flex-col gap-3"
          >
            <span className="font-pixel text-[10px] tracking-[0.14em] text-muted">/{String(i + 1).padStart(2, "0")}</span>
            <h3 className="font-sans font-extrabold text-white text-[20px] md:text-[22px] tracking-[-0.02em] leading-tight m-0">
              {it.title}
            </h3>
            <p className="text-red-400/80 text-[15px] leading-[1.6] m-0">{it.body}</p>
          </m.li>
        ))}
      </m.ol>
    </section>
  );
}

/** 03 · A better way: one system, four benefits, you own the code */
export function BetterWay() {
  const t = useTranslations("BetterWay");
  const benefits = t.raw("benefits") as Item[];
  return (
    <section id="better-way" className="relative overflow-hidden px-page-x py-14 sm:py-[140px] border-y border-line">
      <div className="absolute inset-0 pointer-events-none z-0 bg-[radial-gradient(60%_60%_at_20%_10%,var(--c-accent-glow),transparent_60%),radial-gradient(50%_40%_at_90%_90%,rgba(235,69,159,0.18),transparent_65%)]" />
      <div className="absolute inset-0 pointer-events-none z-10 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:80px_80px] [mask-image:radial-gradient(80%_80%_at_50%_50%,#000_30%,transparent_90%)]" />
      <div className="relative z-20 max-w-max-w mx-auto">
        <SectionHead n="03" label={t("label")} title={t("title")} />
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-[1px] bg-line rounded-[16px] md:rounded-[24px] overflow-hidden pn-ring-wrap border border-line">
          {benefits.map((b, i) => (
            <div
              key={b.title}
              className="bg-card p-4 md:p-[32px_28px] flex flex-col gap-3 md:min-h-[220px] transition-colors duration-fast hover:bg-card-soft"
            >
              <span className="text-accent font-pixel text-[10px] tracking-[0.14em]">/{String(i + 1).padStart(2, "0")}</span>
              <h3 className="font-sans font-extrabold text-[20px] md:text-[24px] tracking-[-0.02em] leading-tight text-white m-0">
                {b.title}
              </h3>
              <p className="text-soft text-[14px] md:text-[15px] leading-[1.6] m-0">{b.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 font-sans font-semibold text-white text-[16px] md:text-[18px] m-0">{t("footer")}</p>
      </div>
    </section>
  );
}
