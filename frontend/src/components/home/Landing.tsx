import { useEffect, useRef, useState } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";
import { SiteNav } from "@components/SiteNav";
import { SiteFooter } from "@components/SiteFooter";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Services } from "./sections/Services";
import { Work } from "./sections/Work";
import { Inside } from "./sections/Inside";
import { HowWeWork } from "./sections/HowWeWork";
import { Company } from "./sections/Company";
import { Technology } from "./sections/Technology";
import { Insights } from "./sections/Insights";
import { CareersTeaser } from "./sections/CareersTeaser";
import { Faq } from "./sections/Faq";
import { ContactSection } from "./sections/ContactSection";

const NAV_SECTION_IDS = ["services", "work", "company", "insights"];

export const Landing = () => {
  const [overHero, setOverHero] = useState(true);
  const [isNavHidden, setIsNavHidden] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const { scrollY } = useScroll();
  const lastScrollY = useRef(0);

  useMotionValueEvent(scrollY, "change", (latest) => {
    // The bar is dark glass while it sits over the hero and light glass after.
    const hero = document.getElementById("hero");
    setOverHero(!hero || latest < hero.offsetHeight - 80);

    const previous = lastScrollY.current;
    lastScrollY.current = latest;

    // Reading down hides the bar, any move back up brings it straight back, and
    // the top of the page always shows it. The 4px deadband stops trackpad
    // jitter and momentum overscroll from flickering it on and off.
    if (latest < 140) setIsNavHidden(false);
    else if (latest - previous > 4) setIsNavHidden(true);
    else if (previous - latest > 4) setIsNavHidden(false);
  });

  useEffect(() => {
    const elements = NAV_SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-50% 0px -50% 0px", threshold: 0 },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-[100dvh] bg-background text-foreground selection:bg-primary/20">
      <SiteNav tone={overHero ? "dark" : "light"} isHidden={isNavHidden} activeSection={activeSection} />
      <main>
        <Hero />
        <About />
        <Services />
        <Work />
        <Inside />
        <HowWeWork />
        <Company />
        <Technology />
        <Insights />
        <CareersTeaser />
        <Faq />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
};
