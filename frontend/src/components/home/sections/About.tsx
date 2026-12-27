import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { scrollSectionIntoView } from "@/lib/scroll-to-section";

const LEAD =
  "RadCrew is a team of veteran engineers: lead and staff engineers, four of them from Toptal. The people you meet on the first call are the people who build your product.";
const TAIL = "We ship new products, rescue the ones that stalled, and mentor your team through the edge cases.";

const words = [
  ...LEAD.split(" ").map((text) => ({ text, dim: false })),
  ...TAIL.split(" ").map((text) => ({ text, dim: true })),
];

/** One word that brightens as the reader scrolls through its slice of the paragraph. */
const LitWord = ({ text, dim, progress, index }: { text: string; dim: boolean; progress: MotionValue<number>; index: number }) => {
  const opacity = useTransform(progress, [index / words.length, (index + 1) / words.length], [0.16, dim ? 0.5 : 1]);
  return <motion.span style={{ opacity }}>{text}</motion.span>;
};

export const About = () => {
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: paragraphRef, offset: ["start 0.85", "end 0.45"] });

  return (
    <section aria-labelledby="about-heading" className="container-site flex flex-wrap gap-x-12 gap-y-6 pb-28 pt-28 md:pt-36">
      <h2 id="about-heading" className="eyebrow shrink-0 basis-[260px] self-start pt-2.5">
        Who we are
      </h2>
      <div className="flex min-w-0 flex-[1_1_640px] flex-col gap-8">
        <p ref={paragraphRef} className="text-[clamp(1.75rem,3vw,2.875rem)] leading-[1.24] tracking-[-0.025em]">
          {reduced ? (
            <>
              {LEAD} <span className="text-white/50">{TAIL}</span>
            </>
          ) : (
            words.map((word, index) => (
              <span key={index}>
                <LitWord text={word.text} dim={word.dim} progress={scrollYProgress} index={index} />{" "}
              </span>
            ))
          )}
        </p>
        <a
          href="#company"
          onClick={(event) => {
            event.preventDefault();
            scrollSectionIntoView("company");
          }}
          className="inline-flex items-center gap-2 self-start border-b border-foreground pb-0.5 font-medium transition-colors hover:border-primary hover:text-primary"
        >
          About the company
          <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
        </a>
      </div>
    </section>
  );
};
