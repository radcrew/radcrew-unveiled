import type { Variants } from "framer-motion";

/** The house easing: quick off the mark, long settle. */
const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Page-load entrances for the hero and the careers pages. Sections further down
 * use `Reveal`, which enters on scroll instead of on load.
 *
 * - `staggerContainer` around a group, so its children arrive one after another.
 * - `fadeIn` for each child, and for single elements that enter on their own.
 */

export const fadeIn: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE },
  },
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};
