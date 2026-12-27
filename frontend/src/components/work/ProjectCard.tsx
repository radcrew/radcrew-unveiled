import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SamplePill } from "@components/SamplePill";
import { ProjectKindLabel } from "./ProjectKindLabel";
import type { Project } from "@/content/projects";
import { paths } from "@/content/site-map";

type ProjectCardProps = {
  project: Project;
  /** The card's title level, so it fits the outline of the page it sits on. */
  headingLevel: "h2" | "h3";
};

/** A project as one link: its first screen, labels, title and headline. */
export const ProjectCard = ({ project, headingLevel: Heading }: ProjectCardProps) => (
  <Link
    to={paths.project(project.slug)}
    className="group flex flex-col gap-5 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-on-dark focus-visible:ring-offset-4 focus-visible:ring-offset-background"
  >
    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-[#0C1022]">
      {project.images[0] ? (
        <img
          src={project.images[0]}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-left-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div aria-hidden="true" className="bg-grid grid h-full w-full place-items-center">
          <span className="text-sm text-white/45">Screens coming</span>
        </div>
      )}
    </div>
    <div className="flex flex-wrap items-center gap-3 text-sm text-white/65">
      <ProjectKindLabel kind={project.kind} />
      <span>{project.category}</span>
      <SamplePill note={project.sample} />
    </div>
    <div className="flex flex-col gap-2">
      <Heading className="text-3xl font-medium tracking-[-0.035em] text-white transition-colors group-hover:text-primary-on-dark">
        {project.title}
      </Heading>
      <p className="text-lg text-white/70">{project.headline}</p>
    </div>
    <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary-on-dark">
      See the project
      <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
    </span>
  </Link>
);
