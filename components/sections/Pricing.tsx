"use client";

import { useTranslations } from "next-intl";
import { m } from "framer-motion";
import { trackEvent } from "@/lib/analytics/events";
import { Dot, Btn } from "../ui/Atoms";
import { Icon } from "../icons";
import { staggerSlow, fadeUp, staggerNormal } from "@/lib/motion";

type PlanData = {
  name: string; label: string; price: string; period: string;
  desc: string; cta: string; features: string[];
};

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export function Pricing() {
  const t = useTranslations("Pricing");
  const plans = t.raw("plans") as (PlanData & { featured?: boolean })[];
  // The Blueprint Sprint is the entry point, so it is the featured card
  const plansWithFeatured = plans.map((p, i) => ({ ...p, featured: i === 0 }));

  return (
    <section id="pricing" className="px-page-x py-14 sm:py-[140px] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none z-0 bg-[radial-gradient(circle_at_20%_80%,rgba(88,101,242,0.03)_0%,transparent_60%)]" />
      <div className="max-w-max-w mx-auto relative z-20">

        {/* Section header */}
        <m.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="flex flex-col mb-8 sm:mb-16"
        >
          <div className="text-muted font-pixel text-[10px] tracking-[0.15em] mb-4 flex items-center gap-2.5 uppercase">
            <Dot className="shadow-[0_0_10px_var(--c-accent)]" />
            {t("eyebrow")}
          </div>
          <h2 className="font-sans font-extrabold text-[24px] sm:text-[clamp(32px,4.2vw,54px)] leading-[1.02] tracking-[-0.03em] m-0 text-white uppercase max-w-[15ch]">
            {t("title")}
          </h2>
        </m.div>

        {/* Pricing cards */}
        <m.div
          variants={staggerSlow}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          {plansWithFeatured.map((p) => (
            <m.div
              key={p.name}
              variants={fadeUp}
              whileHover={
                p.featured
                  ? { y: -6, boxShadow: "0 0 60px rgba(88,101,242,0.2), 0 24px 50px rgba(0,0,0,0.4)", transition: { type: "spring", stiffness: 320, damping: 22 } }
                  : { y: -4, transition: { type: "spring", stiffness: 320, damping: 22 } }
              }
              className={`relative group rounded-[28px] p-8 flex flex-col transition-colors duration-300 ${
                p.featured
                  ? "bg-white/[0.04] border border-accent/40 shadow-[0_0_40px_rgba(88,101,242,0.1)] pn-shimmer-border"
                  : "bg-card border border-line-soft hover:border-soft"
              }`}
            >
              {p.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-white font-pixel text-[8px] tracking-[0.1em] px-3 py-1 rounded-full uppercase shadow-lg z-30">
                  {t("most_popular")}
                </div>
              )}

              <div className="mb-8">
                <span className="font-pixel text-[9px] tracking-[0.12em] text-muted uppercase">{p.label} · {p.name}</span>
                <h3 className="font-sans font-bold text-[28px] text-white mt-3 mb-1">{p.name}</h3>
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 mt-4">
                  <span className="text-white font-sans font-extrabold text-[30px]">{p.price}</span>
                  <span className="text-muted font-sans text-[14px]">{p.period}</span>
                </div>
                <p className="text-soft text-[14px] leading-[1.6] mt-4 min-h-[48px]">{p.desc}</p>
              </div>

              <div className="flex-grow">
                <m.ul
                  variants={staggerNormal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="list-none p-0 m-0 flex flex-col gap-4"
                >
                  {p.features.map((f) => (
                    <m.li key={f} variants={fadeUp} className="flex items-start gap-3 text-[14px] text-soft">
                      <Icon name="check-circle" size={16} className="text-accent shrink-0 mt-0.5" />
                      {f}
                    </m.li>
                  ))}
                </m.ul>
              </div>

              <div className="mt-10">
                <Btn
                  variant={p.featured ? "primary" : "ghost"}
                  className="w-full justify-center"
                  onClick={() => { trackEvent("pricing_cta_click", { plan: p.name }); window.location.hash = "engage?tab=diagnostic"; scrollTo("engage"); }}
                >
                  {p.cta} <span className="text-[12px] opacity-80 ml-1">→</span>
                </Btn>
              </div>
            </m.div>
          ))}
        </m.div>

        <m.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-10 text-center text-soft text-[15px] md:text-[17px] leading-[1.6]"
        >
          {t("note")}
        </m.p>
      </div>
    </section>
  );
}
