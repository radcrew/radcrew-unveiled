import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { CountUp } from "@components/motion/CountUp";
import { SamplePill } from "@components/SamplePill";
import { scrollSectionIntoView } from "@/lib/scroll-to-section";
import { cn } from "@/lib/utils";
import { EASE_OUT } from "@/lib/easing";
import { heroCopy } from "@/content/company";
import { proofStats } from "@/content/proof";
import { HeroBackdrop } from "../HeroBackdrop";
import { ReviewBadge } from "../ReviewBadge";
import { fadeIn, staggerContainer } from "../motion";

const barIn: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay: 1.1, ease: EASE_OUT } },
};

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-on-dark focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** The first screen: the company's core idea, over a planet with the crew's rocket landed on it. */
export const Hero = () => {
  const reduced = useReducedMotion();
  const initial = reduced ? false : "hidden";

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-background text-white"
    >
      <HeroBackdrop />
      {/* Darkens the left, so the copy always reads against the scene. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, hsl(var(--background)) 0%, hsl(var(--background) / 0.86) 34%, hsl(var(--background) / 0) 62%), linear-gradient(0deg, hsl(var(--background)) 0%, hsl(var(--background) / 0) 22%)",
        }}
      />

      <div className="container-site relative flex flex-1 items-center pt-[calc(var(--site-header-height)+2.5rem)] lg:pt-[var(--site-header-height)]">
        <motion.div variants={staggerContainer} initial={initial} animate="visible" className="flex max-w-[680px] flex-col gap-7">
          <motion.p variants={fadeIn} className="flex flex-wrap items-center gap-2.5 text-[0.9375rem] text-white/80">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#7DF0E8] shadow-[0_0_12px_#7DF0E8]" />
            {heroCopy.eyebrow.lead} <strong className="font-semibold text-white">{heroCopy.eyebrow.name}</strong>
            <SamplePill note={heroCopy.sample} />
          </motion.p>
          <motion.h1 variants={fadeIn} className="text-[clamp(3.25rem,7vw,6.75rem)] font-medium leading-[0.94] tracking-[-0.05em]">
            {heroCopy.headline.lead} <span className="accent-serif">{heroCopy.headline.accent}</span>
          </motion.h1>
          <motion.p variants={fadeIn} className="max-w-[44ch] text-lg leading-relaxed text-white/80 md:text-xl">
            {heroCopy.lede}
          </motion.p>
          <motion.div variants={fadeIn} className="flex flex-wrap gap-3 pt-1">
            <button
              type="button"
              onClick={() => scrollSectionIntoView("contact")}
              className={cn("btn-primary", focusRing)}
              data-testid="hero-cta-contact"
            >
              Book a free call
              <ArrowUpRight aria-hidden="true" className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollSectionIntoView("work")}
              className={cn("btn-ghost", focusRing)}
              data-testid="hero-cta-work"
            >
              See our work
            </button>
          </motion.div>
          <motion.ul variants={fadeIn} aria-label="What we build" className="flex flex-wrap gap-2">
            {heroCopy.stacks.map((stack) => (
              <li key={stack} className="rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-sm text-white/80 backdrop-blur">
                {stack}
              </li>
            ))}
          </motion.ul>
          <motion.div variants={fadeIn} className="flex">
            <ReviewBadge />
          </motion.div>
          {proofStats.length > 0 && (
            <motion.dl variants={fadeIn} className="m-0 flex flex-wrap gap-x-10 gap-y-4 border-t border-white/10 pt-6">
              {proofStats.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse gap-0.5">
                  <dt className="text-sm text-white/70">{stat.label}</dt>
                  <dd className="m-0 font-display text-4xl font-medium tracking-[-0.03em] tabular-nums">
                    <CountUp value={stat.value} />
                  </dd>
                </div>
              ))}
            </motion.dl>
          )}
        </motion.div>
      </div>

      <motion.div
        variants={barIn}
        initial={initial}
        animate="visible"
        className="container-site relative flex pb-8 pt-4"
      >
        <button
          type="button"
          onClick={() => scrollSectionIntoView("crew")}
          className={cn("hidden items-center gap-2.5 text-sm font-medium text-white/75 hover:text-white lg:inline-flex", focusRing)}
        >
          <ArrowDown aria-hidden="true" className="h-4 w-4" />
          Scroll to launch
        </button>
      </motion.div>
    </section>
  );
};
