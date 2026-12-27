import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowDown, ArrowUpRight, BadgeCheck, Move3d } from "lucide-react";
import { CountUp } from "@components/motion/CountUp";
import { StackScene } from "@components/stack-scene/StackScene";
import { stackLayers, type StackLayerKey } from "@components/stack-scene/stack-layers";
import { scrollSectionIntoView } from "@/lib/scroll-to-section";
import { cn } from "@/lib/utils";
import { ReviewBadge } from "../ReviewBadge";
import { proofStats } from "../static-data";
import { fadeIn, staggerContainer } from "../motion";
import { EASE_OUT } from "@/lib/easing";

/** What we do on each layer of the stack, shown when a visitor picks one. */
const layerBlurbs: Record<StackLayerKey, string> = {
  product: "Web platforms and iOS and Android apps your customers use every day.",
  ai: "LLM features, retrieval and agents, shipped with evaluation and guardrails.",
  chain: "Smart contracts and dApps on EVM chains and Solana, tested before they hold funds.",
  cloud: "APIs, data and the cloud under them, built to carry real traffic.",
};

const barIn: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay: 1.1, ease: EASE_OUT } },
};

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-on-dark focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export const Hero = () => {
  const reduced = useReducedMotion();
  const initial = reduced ? false : "hidden";
  const [active, setActive] = useState<number | null>(null);
  const activeLayer = active === null ? null : stackLayers[active];

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-background text-white"
    >
      {/* A night sky: cobalt light behind the stack, violet high on the right. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(52% 58% at 74% 46%, rgb(74 99 255 / 0.24) 0%, rgb(74 99 255 / 0) 70%), radial-gradient(38% 42% at 96% 4%, rgb(154 125 255 / 0.16) 0%, rgb(154 125 255 / 0) 70%), linear-gradient(0deg, hsl(var(--background)) 0%, hsl(var(--background) / 0) 26%)",
        }}
      />

      <div className="container-site relative grid flex-1 items-center gap-x-8 gap-y-4 pt-[calc(var(--site-header-height)+2.5rem)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:pt-[var(--site-header-height)]">
        <motion.div variants={staggerContainer} initial={initial} animate="visible" className="relative z-10 flex flex-col gap-7">
          <motion.p variants={fadeIn} className="flex items-center gap-2.5 text-[0.9375rem] font-medium text-white/85">
            <BadgeCheck aria-hidden="true" className="h-5 w-5 text-primary-on-dark" />
            Lead and staff engineers, four of them from Toptal
          </motion.p>
          <motion.h1
            variants={fadeIn}
            className="text-[clamp(3rem,6.3vw,6rem)] font-medium leading-[0.96] tracking-[-0.045em]"
          >
            Veteran engineers who build, fix and <span className="accent-serif">scale your software.</span>
          </motion.h1>
          <motion.p variants={fadeIn} className="max-w-[46ch] text-lg leading-relaxed text-white/80 md:text-xl">
            AI products and agentic systems, web and mobile apps, and blockchain. We ship new products, rescue the ones
            that stalled and mentor the team that owns them.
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

        <div className="relative h-[min(96vw,480px)] lg:-mr-[4vw] lg:h-[min(80vh,780px)]">
          <StackScene active={active} onSelect={setActive} className="absolute inset-0" />
          {/* Positioned by this wrapper, since motion owns the caption's own transform. */}
          <div aria-live="polite" className="pointer-events-none absolute inset-x-0 bottom-2 flex justify-center px-4">
            <AnimatePresence>
              {activeLayer && (
                <motion.p
                  key={activeLayer.key}
                  initial={reduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: 10 }}
                  transition={{ duration: 0.35, ease: EASE_OUT }}
                  className="glass-dark w-full max-w-[400px] rounded-2xl px-5 py-4 text-[0.9375rem] leading-snug"
                >
                  <span className="mb-1 block font-medium" style={{ color: activeLayer.color }}>
                    {activeLayer.label}
                  </span>
                  {layerBlurbs[activeLayer.key]}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <motion.div
        variants={barIn}
        initial={initial}
        animate="visible"
        className="container-site relative grid items-center gap-4 pb-8 pt-4 lg:grid-cols-[1fr_auto_1fr]"
      >
        <button
          type="button"
          onClick={() => scrollSectionIntoView("services")}
          className={cn(
            "hidden items-center gap-2.5 justify-self-start text-sm font-medium text-white/75 hover:text-white lg:inline-flex",
            focusRing,
          )}
        >
          <ArrowDown aria-hidden="true" className="h-4 w-4" />
          Scroll to explore
        </button>
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
          <span className="hidden items-center gap-2 text-sm font-medium text-white/75 sm:inline-flex">
            <Move3d aria-hidden="true" className="h-4 w-4" />
            Drag to rotate
          </span>
          <div
            role="group"
            aria-label="Explore the stack"
            className="flex flex-wrap justify-center gap-1 rounded-3xl border border-white/15 bg-white/[0.03] p-1 sm:rounded-full"
          >
            {stackLayers.map((layer, index) => {
              const pressed = active === index;
              return (
                <button
                  key={layer.key}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => setActive(pressed ? null : index)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                    pressed ? "bg-white/[0.12] text-white" : "text-white/70 hover:text-white",
                    focusRing,
                  )}
                >
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full" style={{ background: layer.color }} />
                  {layer.label}
                </button>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
};
