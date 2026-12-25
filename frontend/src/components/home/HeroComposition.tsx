import type { ReactNode } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/** Each card rises in after the headline, in the order its `custom` delay sets. */
const cardIn: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number) => ({ opacity: 1, y: 0, transition: { duration: 0.9, delay, ease: EASE } }),
};

const Keyword = ({ children }: { children: ReactNode }) => <span className="text-[#8AA4FF]">{children}</span>;
const Call = ({ children }: { children: ReactNode }) => <span className="text-[#F2C97D]">{children}</span>;
const Literal = ({ children }: { children: ReactNode }) => <span className="text-[#7FD1AE]">{children}</span>;

const Caret = ({ className = "" }: { className?: string }) => (
  <span
    className={`ml-0.5 inline-block h-[1.05em] w-0.5 bg-current align-[-2px] motion-safe:animate-caret ${className}`}
  />
);

/** The retrieval loop of the site's own assistant, trimmed to fit the card. */
const codeLines: ReactNode[] = [
  <>
    <Keyword>export async function</Keyword> <Call>answer</Call>(q) {"{"}
  </>,
  <>
    {"  "}
    <Keyword>const</Keyword> docs = <Keyword>await</Keyword> store.<Call>search</Call>(q, {"{"} k: <Literal>4</Literal> {"}"});
  </>,
  <>
    {"  "}
    <Keyword>if</Keyword> (!docs.length) <Keyword>return</Keyword> <Call>handoff</Call>();
  </>,
  <>
    {"  "}
    <Keyword>return</Keyword> llm.<Call>stream</Call>(<Call>prompt</Call>(q, docs));
  </>,
  <>
    {"}"}
    <Caret className="text-[#8AA4FF]" />
  </>,
];

const Check = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#5FD3B0" strokeWidth="1.8" aria-hidden="true">
    <path d="M3 7.5 6 10l5-6" />
  </svg>
);

const nodeBox = "fill-white/[0.08] stroke-white/30";

/**
 * Decorative product illustration for the hero: what a RadCrew engagement looks
 * like from the inside. It is built in markup rather than shipped as an image so
 * every label stays sharp and real. Hidden from assistive tech, since the
 * headline beside it already says what the page is about.
 */
export const HeroComposition = () => {
  const reduced = useReducedMotion();
  const card = (delay: number) => ({
    variants: cardIn,
    custom: delay,
    initial: reduced ? (false as const) : "hidden",
    animate: "visible",
  });

  return (
    <div aria-hidden="true" className="relative flex min-w-0 flex-[1_1_560px] flex-col gap-4 lg:block lg:h-[560px]">
      <div className="motion-safe:animate-float lg:absolute lg:right-0 lg:top-0 lg:z-10 lg:w-[300px]">
        <motion.div {...card(0.45)} className="glass flex flex-col gap-3 rounded-2xl p-4">
          <div className="flex items-center justify-between text-[13px] text-white/75">
            <span className="flex items-center gap-2 font-medium text-white">
              <span className="h-2 w-2 rounded-full bg-[#5FD3B0] motion-safe:animate-pulse-soft" />
              Ask RadCrew
            </span>
            <span>AI assistant</span>
          </div>
          <p className="max-w-[85%] self-end rounded-xl rounded-br-sm bg-white/[0.12] px-3 py-2 text-sm">
            How soon can you start?
          </p>
          <p className="rounded-xl rounded-bl-sm bg-white px-3 py-2.5 text-sm leading-normal text-foreground">
            <span className="block motion-safe:animate-type">
              Typically within two weeks of signing. Want me to draft a project brief?
              <Caret />
            </span>
          </p>
          <div className="flex flex-wrap gap-1.5 text-xs">
            <span className="rounded-full border border-white/25 px-2.5 py-1">Scope my project</span>
            <span className="rounded-full border border-white/25 px-2.5 py-1">Fixed price?</span>
          </div>
        </motion.div>
      </div>

      <div className="motion-safe:animate-float-slow lg:absolute lg:left-0 lg:top-[200px] lg:w-[420px]">
        <motion.div {...card(0.6)} className="glass overflow-hidden rounded-2xl !bg-[rgb(12_14_18/0.6)]">
          <div className="flex items-center gap-2 border-b border-white/10 px-3.5 py-2.5 font-mono text-xs text-white/60">
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="ml-2">retrieval.ts</span>
          </div>
          <pre className="overflow-hidden whitespace-pre px-[18px] py-4 font-mono text-[13px] leading-[1.75] text-[#D7DAE0]">
            <code>
              {codeLines.map((line, index) => (
                <span key={index} className="block">
                  {line}
                </span>
              ))}
            </code>
          </pre>
        </motion.div>
      </div>

      <div className="hidden motion-safe:animate-float-slow lg:absolute lg:right-0 lg:top-[352px] lg:block lg:w-[270px]">
        <motion.div {...card(0.9)} className="glass rounded-2xl p-3.5">
          <p className="mb-2 text-xs text-white/60">System map</p>
          <svg viewBox="0 0 240 130" className="block w-full">
            <path d="M58 24 H100 V58" fill="none" stroke="#8AA4FF" strokeWidth="1.4" strokeDasharray="4 4" className="motion-safe:animate-dash" />
            <path d="M58 104 H100 V78" fill="none" stroke="#8AA4FF" strokeWidth="1.4" strokeDasharray="4 4" className="motion-safe:animate-dash" />
            <path d="M148 62 H166 V24 H180" fill="none" stroke="#7FD1AE" strokeWidth="1.4" strokeDasharray="4 4" className="motion-safe:animate-dash" />
            <path d="M148 74 H166 V104 H180" fill="none" stroke="#F2C97D" strokeWidth="1.4" strokeDasharray="4 4" className="motion-safe:animate-dash" />
            <rect x="4" y="12" width="54" height="24" rx="6" className={nodeBox} />
            <text x="31" y="28" textAnchor="middle" fontSize="10" fill="#E4E6EA">Web app</text>
            <rect x="4" y="92" width="54" height="24" rx="6" className={nodeBox} />
            <text x="31" y="108" textAnchor="middle" fontSize="10" fill="#E4E6EA">Mobile</text>
            <rect x="100" y="54" width="48" height="28" rx="6" fill="rgba(138,164,255,0.18)" stroke="#8AA4FF" />
            <text x="124" y="72" textAnchor="middle" fontSize="10" fill="#FFFFFF">API</text>
            <rect x="180" y="12" width="56" height="24" rx="6" className={nodeBox} />
            <text x="208" y="28" textAnchor="middle" fontSize="10" fill="#E4E6EA">Vectors</text>
            <rect x="180" y="92" width="56" height="24" rx="6" className={nodeBox} />
            <text x="208" y="108" textAnchor="middle" fontSize="10" fill="#E4E6EA">Contracts</text>
          </svg>
        </motion.div>
      </div>

      <div className="hidden motion-safe:animate-float lg:absolute lg:bottom-0 lg:left-0 lg:block lg:w-[300px]">
        <motion.div {...card(0.75)} className="glass flex flex-col gap-2.5 rounded-2xl p-4 text-[13px]">
          <div className="flex justify-between gap-3">
            <span className="font-medium">Deploy to production</span>
            <span className="font-mono text-white/55">main · 7f3a9c2</span>
          </div>
          <div className="flex justify-between text-white/75">
            <span className="flex items-center gap-2">
              <Check />
              Tests
            </span>
            <span>passed</span>
          </div>
          <div className="flex justify-between text-white/75">
            <span className="flex items-center gap-2">
              <Check />
              Build
            </span>
            <span>passed</span>
          </div>
          <div className="flex justify-between">
            <span className="flex items-center gap-2">
              <span className="mx-[3px] h-2 w-2 rounded-full bg-primary-on-dark motion-safe:animate-pulse-soft" />
              Deploy
            </span>
            <span>rolling out</span>
          </div>
          <div className="h-1 overflow-hidden rounded-full bg-white/[0.12]">
            <div className="h-full w-full origin-left bg-primary-on-dark motion-safe:animate-bar" />
          </div>
        </motion.div>
      </div>
    </div>
  );
};
