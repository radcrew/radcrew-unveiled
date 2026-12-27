import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@components/motion/Reveal";
import { ProjectKindLabel } from "@components/work/ProjectKindLabel";
import { ScreenViewer } from "@components/work/ScreenViewer";
import { scrollSectionIntoView } from "@/lib/scroll-to-section";
import { cn } from "@/lib/utils";
import { projects, type Project } from "@/content/projects";
import { paths } from "@/content/site-map";

/** The wall shows projects with real screens; the rest wait for their case study pages. */
const shownProjects = projects.filter((project) => project.images.length > 0);

/** The light behind each project, one per project in order. */
const panelGlows = ["74 99 255", "154 125 255", "79 190 220"];

const pad = (n: number) => String(n).padStart(2, "0");

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-on-dark focus-visible:ring-offset-2 focus-visible:ring-offset-background";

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
            <ProjectKindLabel kind={project.kind} />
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
          <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link to={paths.project(project.slug)} className={cn("btn-ghost", focusRing)}>
              See the project
              <ArrowRight aria-hidden="true" className="h-5 w-5" />
            </Link>
            <button
              type="button"
              onClick={() => scrollSectionIntoView("contact")}
              className={cn("inline-flex items-center gap-2 border-b border-white/40 pb-1 font-semibold text-white hover:border-white", focusRing)}
            >
              Discuss a similar project
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
        </Reveal>
        <Reveal from="left" delay={0.1} className="min-w-0">
          <ScreenViewer project={project} frame="laptop" />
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
        Launched by <span className="accent-serif">the crew.</span>
      </h2>
      <p className="max-w-[52ch] text-lg text-muted-foreground">Our own products and client builds, each taken from first idea to live product.</p>
    </div>
    {shownProjects.map((project, index) => (
      <ProjectPanel key={project.slug} project={project} index={index} />
    ))}
  </section>
);
