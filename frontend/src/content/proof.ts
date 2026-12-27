import type { Testimonial } from "./testimonials";

/** A public review profile, such as Clutch, G2 or GoodFirms. */
export type ReviewProfile = {
  platform: string;
  /** Average rating out of 5, exactly as the platform shows it. */
  rating: number;
  reviewCount: number;
  url: string;
};

/**
 * The review badge under the hero buttons. It only renders when this is set,
 * and it must be copied from a real profile: an invented rating is worse than
 * no badge at all.
 */
export const reviewProfile: ReviewProfile | null = null;

export type ProofStat = { value: string; label: string };

/**
 * Track record under the hero headline. Only numbers the team can back up on a
 * call belong here, for example "60+" products shipped or "15+" years per lead
 * engineer. The band is hidden while this is empty.
 */
export const proofStats: ProofStat[] = [];

/**
 * Real, permitted client quotes. The testimonials section is hidden while this
 * is empty. Never fill it from `sampleTestimonials`: those people and
 * companies do not exist.
 */
export const clientTestimonials: Testimonial[] = [];
