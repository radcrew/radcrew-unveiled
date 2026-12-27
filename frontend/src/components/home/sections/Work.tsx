import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@components/motion/Reveal";
import { scrollSectionIntoView } from "@/lib/scroll-to-section";
import { EASE_OUT } from "@/lib/easing";
import { cn } from "@/lib/utils";
import { PROJECT_KIND_LABELS, projects, type Project, type ProjectKind } from "@/content/projects";

/** The wall shows projects with real screens; the rest wait for their case study pages. */
const shownProjects = projects.filter((project) => project.images.length > 0);

/** The light behind each project, one per project in order. */
const panelGlows = ["74 99 255", "154 125 255", "79 190 220"];

const pad = (n: number) => String(n).padStart(2, "0");

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-on-dark focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const kindStyles: Record<ProjectKind, string> = {
  product: "border-primary-on-dark/40 bg-primary-on-dark/15 text-white",
  client: "border-violet-300/40 bg-violet-300/10 text-violet-100",
};

/** Whether the project is our own product or built for a client. */
const KindLabel = ({ kind }: { kind: ProjectKind }) => (
  <span className={cn("rounded-full border px-2.5 py-0.5 text-xs font-semibold tracking-wide", kindStyles[kind])}>
    {PROJECT_KIND_LABELS[kind]}
  </span>
);

/** A browser frame that steps through the project's real screenshots. */
const ScreenViewer = ({ project }: { project: Project }) => {
  const shots = project.images;
  const [shown, setShown] = useState(0);
  const reduced = useReducedMotion();
  if (shots.length === 0) return null;
  const go = (step: number) => setShown((current) => (current + step + shots.length) % shots.length);

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="w-full overflow-hidden rounded-[18px] border border-white/15 bg-[#0C1022] shadow-[0_40px_100px_-30px_rgb(0_0_0/0.85),0_0_0_6px_rgb(255_255_255/0.03)]">
        <div aria-hidden="true" className="flex h-9 items-center gap-1.5 border-b border-white/10 px-4">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        </div>
        <div className="relative aspect-[16/10] overflow-hidden bg-white">
          <AnimatePresence initial={false}>
            <motion.img
              key={shown}
              src={shots[shown]}
              alt={`${project.title}, screen ${shown + 1} of ${shots.length}`}
              loading="lazy"
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduced ? undefined : { opacity: 0 }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
              className="absolute inset-0 h-full w-full object-cover object-left-top"
            />
          </AnimatePresence>
        </div>
      </div>
      {shots.length > 1 && (
        <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] p-1.5">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label={`Previous ${project.title} screen`}
            className={cn("grid h-9 w-9 place-items-center rounded-full text-white/80 hover:bg-white/10 hover:text-white", focusRing)}
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          </button>
          <span aria-live="polite" className="min-w-[6.5rem] text-center text-sm font-medium tabular-nums text-white/85">
            Screen {shown + 1} of {shots.length}
          </span>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label={`Next ${project.title} screen`}
            className={cn("grid h-9 w-9 place-items-center rounded-full text-white/80 hover:bg-white/10 hover:text-white", focusRing)}
          >
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
};

const ProjectPanel = ({ project, index }: { project: Project; index: number }) => {
  const total = shownProjects.length;
  const glow = panelGlows[index % panelGlows.length];
  return (
    <article aria-labelledby={`work-${index}`} className="relative overflow-hidden border-t border-white/10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(55% 65% at 78% 50%, rgb(${glow} / 0.2) 0%, rgb(${glow} / 0) 70%)`,
        }}
      />
      <div className="container-site relative grid items-center gap-x-16 gap-y-12 py-20 md:py-24 lg:min-h-[88svh] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <Reveal className="flex min-w-0 flex-col gap-7">
          <div className="flex items-center gap-4 text-sm font-medium">
            <span className="text-primary-on-dark tabular-nums">{pad(index + 1)}</span>
            <span aria-hidden="true" className="relative h-px w-20 bg-white/20">
              <span
                className="absolute inset-y-0 left-0 bg-primary-on-dark"
                style={{ width: `${((index + 1) / total) * 100}%` }}
              />
            </span>
            <span className="text-white/60 tabular-nums">{pad(total)}</span>
            <KindLabel kind={project.kind} />
            <span className="text-white/70">{project.category}</span>
          </div>
          <h3
            id={`work-${index}`}
            className="text-[clamp(3.25rem,6.6vw,6.5rem)] font-medium leading-[0.92] tracking-[-0.05em] text-white"
          >
            {project.title}
          </h3>
          <div className="flex flex-col gap-3">
            <p className="accent-serif text-[clamp(1.75rem,2.6vw,2.5rem)] leading-[1.1]">{project.headline}</p>
            <p className="max-w-[50ch] text-[1.0625rem] leading-relaxed text-white/70">{project.description}</p>
          </div>
          <ul className="flex flex-wrap gap-2">
            {project.tags.slice(0, 6).map((tag) => (
              <li key={tag} className="rounded-full border border-white/15 px-3 py-1 text-sm text-white/75">
                {tag}
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => scrollSectionIntoView("contact")}
            className={cn("btn-ghost self-start", focusRing)}
          >
            Discuss a similar project
            <ArrowUpRight aria-hidden="true" className="h-5 w-5" />
          </button>
        </Reveal>
        <Reveal from="left" delay={0.1} className="min-w-0">
          <ScreenViewer project={project} />
        </Reveal>
      </div>
    </article>
  );
};

/**
 * One full-height panel per project, as a case study wall: the product's name,
 * what it is and the stack on the left, its real screens on the right.
 */
export const Work = () => (
  <section id="work" aria-labelledby="work-heading">
    <div className="container-site flex flex-col gap-5 pb-16 pt-8">
      <p className="eyebrow">Selected work</p>
      <h2 id="work-heading" className="section-title">
        Products we <span className="accent-serif">built and shipped.</span>
      </h2>
    </div>
    {shownProjects.map((project, index) => (
      <ProjectPanel key={project.slug} project={project} index={index} />
    ))}
  </section>
);
