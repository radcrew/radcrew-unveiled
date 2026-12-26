import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { EASE_OUT } from "@/lib/easing";

/**
 * Counts a stat such as "40+" or "100%" up from zero the first time it scrolls
 * into view, keeping whatever follows the number. It renders the final value
 * first, so reduced motion and a value with no leading number simply show it.
 */
export const CountUp = ({ value }: { value: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduced = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    const match = /^(\d+)(.*)$/.exec(value);
    if (!node || !match || !inView || reduced) return;
    const [, digits, suffix] = match;
    const controls = animate(0, Number(digits), {
      duration: 1.6,
      ease: EASE_OUT,
      onUpdate: (latest) => {
        node.textContent = `${Math.round(latest)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, reduced, value]);

  return <span ref={ref}>{value}</span>;
};
