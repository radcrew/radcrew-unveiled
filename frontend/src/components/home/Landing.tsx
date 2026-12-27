import { useRef, useState } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";
import { SiteNav } from "@components/site-nav";
import { SiteFooter } from "@components/SiteFooter";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Services } from "./sections/Services";
import { Work } from "./sections/Work";
import { Testimonials } from "./sections/Testimonials";
import { Lab } from "./sections/Lab";
import { HowWeWork } from "./sections/HowWeWork";
import { Company } from "./sections/Company";
import { Technology } from "./sections/Technology";
import { Insights } from "./sections/Insights";
import { CareersTeaser } from "./sections/CareersTeaser";
import { Faq } from "./sections/Faq";
import { ContactSection } from "./sections/ContactSection";

export const Landing = () => {
  const [isNavHidden, setIsNavHidden] = useState(false);
  const { scrollY } = useScroll();
  const lastScrollY = useRef(0);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = lastScrollY.current;
    lastScrollY.current = latest;

    // Reading down hides the bar, any move back up brings it straight back, and
    // the top of the page always shows it. The 4px deadband stops trackpad
    // jitter and momentum overscroll from flickering it on and off.
    if (latest < 140) setIsNavHidden(false);
    else if (latest - previous > 4) setIsNavHidden(true);
    else if (previous - latest > 4) setIsNavHidden(false);
  });

  return (
    <div className="min-h-[100dvh] bg-background text-foreground selection:bg-primary/20">
      <SiteNav isHidden={isNavHidden} />
      <main>
        <Hero />
        <About />
        <Services />
        <Work />
        <Testimonials />
        <HowWeWork />
        <Company />
        <Technology />
        <Lab />
        <Insights />
        <CareersTeaser />
        <Faq />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
};
