import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { clientTestimonials } from "@/content/proof";
import type { Testimonial } from "@/content/testimonials";
import { EASE_OUT } from "@/lib/easing";

const ROTATE_MS = 8000;
const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("");

const roundButton =
  "grid h-11 w-11 place-items-center rounded-full border border-white/15 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary";

/**
 * Renders nothing until `clientTestimonials` holds real, permitted quotes, so
 * the page never shows an invented client.
 */
export const Testimonials = () =>
  clientTestimonials.length > 0 ? <TestimonialCarousel testimonials={clientTestimonials} /> : null;

/**
 * One large quote at a time, chosen by company name. It advances on its own,
 * but stops while the visitor hovers or focuses it, while it is off screen,
 * when they press pause, and always under reduced motion. Screen readers hear
 * a change only when the visitor caused it, never an automatic one.
 */
const TestimonialCarousel = ({ testimonials }: { testimonials: Testimonial[] }) => {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.35 });
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  const count = testimonials.length;
  const quote = testimonials[active];
  const rotating = !reduced && !userPaused && !hovering && inView;

  useEffect(() => {
    if (!rotating) return;
    const timer = window.setTimeout(() => setActive((index) => (index + 1) % count), ROTATE_MS);
    return () => window.clearTimeout(timer);
  }, [active, rotating, count]);

  const go = (index: number) => setActive((index + count) % count);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="testimonials-heading"
      className="relative overflow-hidden border-y border-border bg-graphite"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setHovering(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setHovering(false);
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_85%_0%,rgb(46_91_255/0.16),transparent_70%)]"
      />
      <div className="container-site relative flex flex-col gap-12 py-28 md:py-32">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
          <div className="flex flex-col gap-3.5">
            <p className="eyebrow">Clients</p>
            <h2 id="testimonials-heading" className="section-title">
              What clients <span className="accent-serif">say.</span>
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <span className="mr-2 font-mono text-sm tabular-nums text-muted-foreground">
              {String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </span>
            <button type="button" onClick={() => go(active - 1)} className={roundButton} aria-label="Previous quote">
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            </button>
            {!reduced && (
              <button
                type="button"
                onClick={() => setUserPaused((paused) => !paused)}
                className={roundButton}
                aria-label={userPaused ? "Play quotes" : "Pause quotes"}
              >
                {userPaused ? <Play aria-hidden="true" className="h-4 w-4" /> : <Pause aria-hidden="true" className="h-4 w-4" />}
              </button>
            )}
            <button type="button" onClick={() => go(active + 1)} className={roundButton} aria-label="Next quote">
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div aria-live={rotating ? "off" : "polite"} className="relative min-h-[300px] sm:min-h-[260px]">
          <svg
            aria-hidden="true"
            viewBox="0 0 48 36"
            className="absolute -top-2 left-0 h-12 w-16 text-primary/40"
            fill="currentColor"
          >
            <path d="M0 36V21.6C0 9.6 6.4 2.4 19.2 0l2.4 5.6C14.4 7.6 11.2 11.6 10.8 16.8H19.2V36H0Zm26.4 0V21.6C26.4 9.6 32.8 2.4 45.6 0L48 5.6c-7.2 2-10.4 6-10.8 11.2h8.4V36H26.4Z" />
          </svg>
          <AnimatePresence mode="wait" initial={false}>
            <motion.figure
              key={active}
              initial={reduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.5, ease: EASE_OUT }}
              className="m-0 flex flex-col gap-9 pt-16"
            >
              <blockquote className="max-w-[60rem] text-[clamp(1.625rem,3vw,2.75rem)] font-medium leading-[1.22] tracking-[-0.025em]">
                {quote.quote}
              </blockquote>
              <figcaption className="flex flex-wrap items-center gap-x-6 gap-y-4">
                <span className="flex items-center gap-5">
                  {quote.photo ? (
                    <img
                      src={quote.photo}
                      alt=""
                      width={96}
                      height={96}
                      className="h-20 w-20 shrink-0 rounded-full bg-white/5 object-cover ring-1 ring-white/15 md:h-24 md:w-24"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="grid h-20 w-20 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#8AA4FF] to-[#3B5BDB] text-xl font-semibold text-[#0A0B0D] md:h-24 md:w-24"
                    >
                      {initials(quote.clientName)}
                    </span>
                  )}
                  <span className="flex flex-col gap-0.5">
                    <span className="text-lg font-medium">{quote.clientName}</span>
                    <span className="text-[0.9375rem] text-muted-foreground">
                      {quote.clientRole}, {quote.clientCompany}
                    </span>
                  </span>
                </span>
                {quote.logo && (
                  <img
                    src={quote.logo}
                    alt={quote.clientCompany}
                    className="h-7 w-auto border-l border-white/15 pl-6 opacity-80 brightness-0 invert"
                  />
                )}
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 lg:grid-cols-6">
          {testimonials.map((item, index) => {
            const isActive = index === active;
            return (
              <button
                key={item.clientCompany}
                type="button"
                onClick={() => go(index)}
                aria-pressed={isActive}
                aria-label={`Quote from ${item.clientName}, ${item.clientCompany}`}
                className="group flex flex-col gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span className="block h-0.5 w-full overflow-hidden rounded-full bg-white/10">
                  {isActive && (
                    // Keyed on `rotating` too: the timer restarts after a pause, so the bar does.
                    <span
                      key={`${active}-${rotating}`}
                      className="block h-full origin-left bg-primary"
                      style={
                        reduced
                          ? undefined
                          : {
                              animation: `progress-fill ${ROTATE_MS}ms linear forwards`,
                              animationPlayState: rotating ? "running" : "paused",
                            }
                      }
                    />
                  )}
                </span>
                {item.logo ? (
                  <img
                    src={item.logo}
                    alt=""
                    className={`h-6 w-auto self-start brightness-0 invert transition-opacity ${
                      isActive ? "opacity-90" : "opacity-45 group-hover:opacity-80"
                    }`}
                  />
                ) : (
                  <span
                    className={`text-[0.9375rem] font-medium transition-colors ${
                      isActive ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"
                    }`}
                  >
                    {item.clientCompany}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
