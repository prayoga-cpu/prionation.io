import { Header } from "./Header";
import { Hero } from "./sections/Hero";
import { LogoMarquee } from "./sections/LogoMarquee";
import { ScrollProgress } from "./ui/ScrollProgress";
import { CursorGlow, FadeSection } from "./home/HomeMotion";
import { Problem, Alternatives, BetterWay } from "./sections/OwnerStory";
import { SelectedWork } from "./sections/SelectedWork";
import { SystemsStrip } from "./sections/SystemsStrip";
import { Pricing } from "./sections/Pricing";
import { Foundation } from "./sections/Foundation";
import { Engage } from "./sections/Engage";
import { Faq } from "./sections/Faq";
import { Lab } from "./sections/Lab";
import { ContentHighlight } from "./sections/ContentHighlight";
import { SiteFooter } from "./sections/SiteFooter";

/* The homepage is a server component. Sections that animate or respond to
   input are client islands (each its own chunk); render-only sections
   (LogoMarquee, Faq) ship no JavaScript and are never hydrated. FadeSection is
   the client reveal wrapper; the section inside it can still be server-rendered. */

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
          <SystemsStrip />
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
