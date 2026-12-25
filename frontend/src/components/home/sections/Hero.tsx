import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { CountUp } from "@components/motion/CountUp";
import heroCircuit from "@/assets/site/hero-circuit.webp";
import realEstateShot from "@/assets/portfolio/real-estate-consultant/Screenshot_1.webp";
import { scrollSectionIntoView } from "@/lib/scroll-to-section";
import { HeroComposition } from "../HeroComposition";
import { ReviewBadge } from "../ReviewBadge";
import { fadeIn, staggerContainer } from "../motion";
import { EASE_OUT } from "@/lib/easing";

/** Track record, on a glass band under the headline. */
const stats = [
  { value: "40+", label: "Products shipped" },
  { value: "12+", label: "Client partnerships" },
  { value: "5", label: "Years in production" },
  { value: "100%", label: "Senior engineers" },
] as const;

const bandIn: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay: 1, ease: EASE_OUT } },
};

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-on-dark focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0B0D]";

export const Hero = () => {
  const reduced = useReducedMotion();
  const initial = reduced ? false : "hidden";

  return (
    <section id="hero" aria-label="Introduction" className="relative overflow-hidden bg-[#0A0B0D] text-white">
      <img
        src={heroCircuit}
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[72%_center] opacity-90"
      />
      {/* Darkens the left for the headline and the foot for the stats band. */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgb(10 11 13 / 0.95) 0%, rgb(10 11 13 / 0.72) 40%, rgb(10 11 13 / 0.3) 75%), linear-gradient(0deg, rgb(10 11 13 / 0.88) 0%, rgb(10 11 13 / 0) 38%)",
        }}
      />

      <div className="container-site relative pt-[calc(var(--site-header-height)+3rem)] lg:pt-[calc(var(--site-header-height)+4.5rem)]">
        <div className="flex flex-wrap items-center gap-x-12 gap-y-14 pb-14 lg:pb-[72px]">
          <motion.div
            variants={staggerContainer}
            initial={initial}
            animate="visible"
            className="flex min-w-0 max-w-[600px] flex-[1_1_520px] flex-col gap-7"
          >
            <motion.p variants={fadeIn} className="inline-flex items-center gap-2.5 text-[0.9375rem] text-white/75">
              <span aria-hidden="true" className="h-1.5 w-1.5 bg-primary-on-dark" />
              Product engineering for AI and Web3
            </motion.p>
            <motion.h1
              variants={fadeIn}
              className="text-[clamp(2.75rem,5vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.04em]"
            >
              Senior engineering teams for AI and Web3 products.
            </motion.h1>
            <motion.p variants={fadeIn} className="max-w-[54ch] text-lg leading-relaxed text-white/75 md:text-[1.1875rem]">
              RadCrew designs, builds and scales production software for startups and growing companies, from the first
              prototype to the hundredth release.
            </motion.p>
            <motion.div variants={fadeIn} className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => scrollSectionIntoView("contact")}
                className={`inline-flex min-h-[52px] items-center gap-2.5 rounded-lg bg-foreground px-6 font-medium text-background transition-colors hover:bg-foreground/90 ${focusRing}`}
                data-testid="hero-cta-contact"
              >
                Start a project
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollSectionIntoView("work")}
                className={`inline-flex min-h-[52px] items-center rounded-lg border border-white/30 px-6 font-medium transition-colors hover:bg-white/10 ${focusRing}`}
                data-testid="hero-cta-work"
              >
                See our work
              </button>
            </motion.div>
            <motion.div variants={fadeIn} className="flex">
              <ReviewBadge />
            </motion.div>
          </motion.div>

          <HeroComposition />
        </div>

        <motion.div variants={bandIn} initial={initial} animate="visible" className="flex flex-wrap gap-4 pb-10">
          <dl className="glass m-0 grid min-w-0 flex-[2.2_1_620px] grid-cols-2 overflow-hidden rounded-2xl sm:grid-cols-4">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`flex flex-col-reverse gap-0.5 px-6 py-5 ${index > 0 ? "sm:border-l sm:border-white/[0.12]" : ""}`}
              >
                <dt className="text-sm text-white/75">{stat.label}</dt>
                <dd className="m-0 text-4xl font-medium tracking-[-0.03em] tabular-nums">
                  <CountUp value={stat.value} />
                </dd>
              </div>
            ))}
          </dl>
          <button
            type="button"
            onClick={() => scrollSectionIntoView("work")}
            className={`glass flex min-w-0 flex-[1_1_340px] items-center gap-4 rounded-2xl p-3.5 pr-5 text-left transition-colors hover:bg-white/[0.12] ${focusRing}`}
          >
            <img
              src={realEstateShot}
              alt=""
              className="h-[78px] w-[116px] flex-none rounded-[10px] object-cover object-left-top"
            />
            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="text-[13px] text-white/75">Featured case study</span>
              <span className="font-medium leading-snug">An AI advisor for commercial property search</span>
            </span>
            <ArrowRight aria-hidden="true" className="h-4 w-4 flex-none" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};
