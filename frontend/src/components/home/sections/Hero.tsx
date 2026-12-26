import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { CountUp } from "@components/motion/CountUp";
import { FluidGradient } from "@components/hero-gradient/FluidGradient";
import realEstateShot from "@/assets/portfolio/real-estate-consultant/Screenshot_1.webp";
import { scrollSectionIntoView } from "@/lib/scroll-to-section";
import { ReviewBadge } from "../ReviewBadge";
import { proofStats } from "../static-data";
import { fadeIn, staggerContainer } from "../motion";
import { EASE_OUT } from "@/lib/easing";

/** Who the team is, in facts a visitor can ask about on the first call. */
const credentials = ["4 Toptal engineers", "Lead and staff engineers", "Build, rescue and mentor"] as const;

/** The service lines, as shortcuts into the services list. */
const disciplines = ["AI and agents", "Web platforms", "iOS and Android", "Blockchain", "Audits and mentoring"] as const;

const bandIn: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.9, ease: EASE_OUT } },
};

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-on-dark focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0B0D]";

export const Hero = () => {
  const reduced = useReducedMotion();
  const initial = reduced ? false : "hidden";

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[#0A0B0D] text-white"
    >
      <FluidGradient />
      {/* Keeps the headline side dark whatever the folds are doing behind it. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgb(10 11 13 / 0.88) 0%, rgb(10 11 13 / 0.55) 42%, rgb(10 11 13 / 0) 75%), linear-gradient(0deg, rgb(10 11 13 / 0.9) 0%, rgb(10 11 13 / 0) 30%)",
        }}
      />

      <div className="container-site relative flex flex-1 flex-col justify-between gap-16 pb-10 pt-[calc(var(--site-header-height)+3.5rem)] lg:pt-[calc(var(--site-header-height)+5rem)]">
        <motion.div
          variants={staggerContainer}
          initial={initial}
          animate="visible"
          className="flex max-w-[760px] flex-col gap-7"
        >
          <motion.ul variants={fadeIn} className="flex flex-wrap gap-2" aria-label="About the team">
            {credentials.map((credential) => (
              <li
                key={credential}
                className="glass-dark inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm text-white/85"
              >
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-primary-on-dark" />
                {credential}
              </li>
            ))}
          </motion.ul>
          <motion.h1
            variants={fadeIn}
            className="text-[clamp(2.75rem,5.6vw,5rem)] font-medium leading-[1.02] tracking-[-0.04em]"
          >
            Veteran engineers who build, fix and scale your software.
          </motion.h1>
          <motion.p variants={fadeIn} className="max-w-[56ch] text-lg leading-relaxed text-white/75 md:text-[1.1875rem]">
            AI products and agentic systems, web platforms, mobile apps and blockchain. We ship your product, take over
            the builds that stalled, and mentor your team through the edge cases that only show up in production.
          </motion.p>
          <motion.div variants={fadeIn} className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => scrollSectionIntoView("contact")}
              className={`inline-flex min-h-[52px] items-center gap-2.5 rounded-lg bg-foreground px-6 font-medium text-background transition-colors hover:bg-foreground/90 ${focusRing}`}
              data-testid="hero-cta-contact"
            >
              Book a free call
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

        <motion.div variants={bandIn} initial={initial} animate="visible" className="flex flex-col gap-4">
          {proofStats.length > 0 && (
            <dl className="glass m-0 grid grid-cols-2 overflow-hidden rounded-2xl sm:grid-cols-4">
              {proofStats.map((stat, index) => (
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
          )}
          <div className="flex flex-wrap items-stretch gap-4">
            <nav aria-label="Services" className="glass flex min-w-0 flex-[2.2_1_620px] flex-wrap items-center gap-2 rounded-2xl p-3">
              {disciplines.map((discipline) => (
                <button
                  key={discipline}
                  type="button"
                  onClick={() => scrollSectionIntoView("services")}
                  className={`rounded-xl px-4 py-3 text-[0.9375rem] text-white/80 transition-colors hover:bg-white/10 hover:text-white ${focusRing}`}
                >
                  {discipline}
                </button>
              ))}
            </nav>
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
          </div>
        </motion.div>
      </div>
    </section>
  );
};
