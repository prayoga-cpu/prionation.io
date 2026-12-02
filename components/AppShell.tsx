"use client";

import { useRef, useEffect } from "react";
import { m } from "framer-motion";
import dynamic from "next/dynamic";
import { Header } from "./Header";
import { Hero } from "./sections/Hero";
import { LogoMarquee } from "./sections/LogoMarquee";
import { ScrollProgress } from "./ui/ScrollProgress";
import { fadeUp } from "@/lib/motion";

/* Below-the-fold sections are still server-rendered (SSR HTML kept → SEO intact,
   zero layout shift), but their client JS is code-split out of the initial
   bundle so it no longer blocks the hero's hydration on mobile. */
const Problem = dynamic(() => import("./sections/OwnerStory").then((m) => m.Problem));
const Alternatives = dynamic(() => import("./sections/OwnerStory").then((m) => m.Alternatives));
const BetterWay = dynamic(() => import("./sections/OwnerStory").then((m) => m.BetterWay));
const SelectedWork = dynamic(() => import("./sections/SelectedWork").then((m) => m.SelectedWork));
const Pricing = dynamic(() => import("./sections/Pricing").then((m) => m.Pricing));
const Foundation = dynamic(() => import("./sections/Foundation").then((m) => m.Foundation));
const Engage = dynamic(() => import("./sections/Engage").then((m) => m.Engage));
const Faq = dynamic(() => import("./sections/Faq").then((m) => m.Faq));
const Lab = dynamic(() => import("./sections/Lab").then((m) => m.Lab));
const ContentHighlight = dynamic(() => import("./sections/ContentHighlight").then((m) => m.ContentHighlight));
const SiteFooter = dynamic(() => import("./sections/SiteFooter").then((m) => m.SiteFooter));

/** Wraps each section with whileInView reveal */
function FadeSection({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <m.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay }}
    >
      {children}
    </m.div>
  );
}

/** Desktop-only cursor glow that follows the mouse */
function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (!glowRef.current) return;
      glowRef.current.style.left = `${e.clientX}px`;
      glowRef.current.style.top = `${e.clientY}px`;
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      ref={glowRef}
      className="pn-cursor-glow hidden lg:block"
      style={{ opacity: 0.18 }}
      aria-hidden="true"
    />
  );
}

export default function AppShell() {
  return (
    <div>
      <ScrollProgress />
      <CursorGlow />
      <Header />
      <main>
        {/* Hero has its own internal stagger, no FadeSection wrapper */}
        <Hero />
        <LogoMarquee />
        {/* The funnel, top to bottom: this is for me → my problem is serious →
            my approach will not work → a better way exists → this will work for
            me (proof, prices, team) → act now → doubts and resources. */}
        <FadeSection>
          <Problem />
        </FadeSection>
        <FadeSection>
          <Alternatives />
        </FadeSection>
        <FadeSection>
          <BetterWay />
        </FadeSection>
        <FadeSection>
          <SelectedWork />
        </FadeSection>
        <FadeSection>
          <Pricing />
        </FadeSection>
        <FadeSection>
          <Foundation />
        </FadeSection>
        <FadeSection>
          <Engage />
        </FadeSection>
        <FadeSection>
          <Faq />
        </FadeSection>
        {/* Our own apps. Below the funnel on purpose: it is extra proof, and
            its last line sends the visitor back up to Engage. */}
        <FadeSection>
          <Lab />
        </FadeSection>
        <FadeSection>
          <ContentHighlight />
        </FadeSection>
      </main>
      <SiteFooter />
    </div>
  );
}
