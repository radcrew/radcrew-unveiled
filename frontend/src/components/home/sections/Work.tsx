import { useLayoutEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useIsMobile } from "@/hooks/use-is-mobile";
import heroCircuit from "@/assets/site/hero-circuit.webp";
import { scrollSectionIntoView } from "@/lib/scroll-to-section";
import { featuredProjects, type FeaturedProject } from "../static-data";

/** Backdrop behind each project's screenshot, one tint per project in order. */
const panelTints = ["#1E2740", "#251E3D", "#1B2E2C"];

const cardClassName =
  "flex w-[min(880px,85vw)] shrink-0 snap-start flex-col overflow-hidden rounded-[20px] border border-[#24272D] bg-[#15171B] md:min-h-[440px] md:flex-row";

const ProjectCard = ({ project, index }: { project: FeaturedProject; index: number }) => {
  const shot = project.images?.[0] ?? project.image;
  return (
    <article className={`group ${cardClassName}`}>
      <div
        className="flex min-w-0 items-end overflow-hidden pl-6 pt-6 md:flex-[1.35_1_0] md:pl-10 md:pt-10"
        style={{ background: panelTints[index % panelTints.length] }}
      >
        <div className="w-full overflow-hidden rounded-tl-[10px] bg-white shadow-[0_24px_60px_-24px_rgb(0_0_0/0.7)]">
          <div aria-hidden="true" className="flex h-7 items-center gap-1.5 bg-[#F2F3F5] px-3">
            <span className="h-2 w-2 rounded-full bg-[#D6D9DE]" />
            <span className="h-2 w-2 rounded-full bg-[#D6D9DE]" />
            <span className="h-2 w-2 rounded-full bg-[#D6D9DE]" />
          </div>
          {shot && (
            <img
              src={shot}
              alt={`${project.title} home screen`}
              loading="lazy"
              className="block aspect-[5/4] w-full object-cover object-left-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          )}
        </div>
      </div>
      <div className="flex min-w-0 flex-col justify-between gap-6 p-6 md:flex-[1_1_0] md:p-8">
        <div className="flex flex-col gap-3.5">
          <p className="flex gap-3 text-[13px] text-white/60">
            <span className="font-mono text-primary-on-dark">{String(index + 1).padStart(2, "0")}</span>
            {project.category}
          </p>
          <h3 className="text-[1.625rem] font-medium leading-[1.18] tracking-[-0.025em] text-white">{project.headline}</h3>
          <p className="text-[0.9375rem] text-[#B4B8C0]">{project.description}</p>
        </div>
        <p className="text-[13px] leading-[1.7] text-white/60">{project.tags.slice(0, 4).join(" · ")}</p>
      </div>
    </article>
  );
};

const NextProjectCard = () => (
  <article className={`relative ${cardClassName} items-end justify-end bg-[#111317] md:items-end`}>
    <img src={heroCircuit} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-55" />
    <div className="glass relative m-6 flex max-w-[520px] flex-col gap-4 rounded-2xl p-7 md:m-8 md:p-8">
      <p className="font-mono text-[13px] text-primary-on-dark">{String(featuredProjects.length + 1).padStart(2, "0")}</p>
      <h3 className="text-4xl font-medium leading-[1.08] tracking-[-0.035em] text-white">Your product could be next.</h3>
      <p className="text-white/75">Tell us what you are building, and the engineer who would lead it will reply.</p>
      <button
        type="button"
        onClick={() => scrollSectionIntoView("contact")}
        className="inline-flex min-h-12 items-center self-start rounded-lg bg-foreground px-5 font-medium text-background transition-colors hover:bg-foreground/90"
      >
        Start a project
      </button>
    </div>
  </article>
);

const Heading = ({ progress }: { progress?: ReturnType<typeof useScroll>["scrollYProgress"] }) => (
  <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
    <div className="flex flex-col gap-3.5">
      <p className="section-label text-white/60">Selected work</p>
      <h2 id="work-heading" className="section-title text-white">
        Products we built and shipped
      </h2>
    </div>
    {progress && (
      <div className="flex items-center gap-5 text-sm text-white/60">
        <span>Scroll to explore</span>
        <span aria-hidden="true" className="relative h-0.5 w-40 overflow-hidden bg-[#24272D]">
          <motion.span className="absolute inset-0 origin-left bg-primary-on-dark" style={{ scaleX: progress }} />
        </span>
      </div>
    )}
  </div>
);

/**
 * The section is as tall as one screen plus the track's overflow. Its inner
 * screen sticks to the top for that whole height, and the page's scroll progress
 * through the section drives the track sideways, so scrolling down reads as the
 * cards sliding past. The overflow is measured from the real track, so it stays
 * right at any viewport width and card count.
 */
const PinnedWork = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [travel, setTravel] = useState(0);
  const travelValue = useMotionValue(0);

  useLayoutEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      const viewport = viewportRef.current;
      if (!track || !viewport) return;
      const next = Math.max(0, track.scrollWidth - viewport.clientWidth);
      setTravel(next);
      travelValue.set(next);
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    if (trackRef.current) observer.observe(trackRef.current);
    if (viewportRef.current) observer.observe(viewportRef.current);
    return () => observer.disconnect();
  }, [travelValue]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const x = useTransform(() => -scrollYProgress.get() * travelValue.get());

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-labelledby="work-heading"
      className="relative bg-[#0A0B0D]"
      // Cancels `scroll-padding-top` for this section alone: the sticky screen
      // already clears the nav, so the anchor should land where pinning begins.
      style={{ height: `calc(100vh + ${travel}px)`, scrollMarginTop: "calc(-1 * var(--site-header-height))" }}
    >
      <div className="sticky top-0 flex h-[100dvh] flex-col justify-center overflow-hidden pb-8 pt-[var(--site-header-height)]">
        <div className="container-site flex flex-col gap-9">
          <Heading progress={scrollYProgress} />
          <div ref={viewportRef}>
            <motion.div ref={trackRef} style={{ x }} className="flex w-max gap-6">
              {featuredProjects.map((project, index) => (
                <ProjectCard key={project.title} project={project} index={index} />
              ))}
              <NextProjectCard />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

/**
 * Phones and reduced motion get an ordinary swipeable row. Turning vertical
 * scroll into horizontal travel is exactly what reduced motion asks us to drop,
 * and on touch screens it fights the browser's own gestures.
 */
const SwipeWork = () => (
  <section id="work" aria-labelledby="work-heading" className="bg-[#0A0B0D] py-24 md:py-28">
    <div className="container-site flex flex-col gap-9">
      <Heading />
      <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:-mx-10 md:px-10">
        {featuredProjects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
        <NextProjectCard />
      </div>
    </div>
  </section>
);

export const Work = () => {
  const isMobile = useIsMobile();
  const reduced = useReducedMotion();
  return !isMobile && !reduced ? <PinnedWork /> : <SwipeWork />;
};
