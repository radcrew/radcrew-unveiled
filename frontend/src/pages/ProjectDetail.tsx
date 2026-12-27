import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CtaBand } from "@components/CtaBand";
import { PageHeader } from "@components/PageHeader";
import { Reveal } from "@components/motion/Reveal";
import { SamplePill } from "@components/SamplePill";
import { ProjectKindLabel } from "@components/work/ProjectKindLabel";
import { ScreenViewer } from "@components/work/ScreenViewer";
import { projects } from "@/content/projects";
import { paths } from "@/content/site-map";
import { NotFound } from "./NotFound";

/** One project. The case study sections (problem, approach, outcome) arrive with real write-ups. */
export const ProjectDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return <NotFound />;

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <main className="min-h-[100dvh] bg-background">
      <PageHeader
        eyebrow={
          <>
            <Link to={paths.work} className="inline-flex items-center gap-2 hover:text-white">
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              Work
            </Link>
            <ProjectKindLabel kind={project.kind} />
            <span>{project.category}</span>
            <SamplePill note={project.sample} />
          </>
        }
        title={project.title}
        lede={<span className="accent-serif text-[clamp(1.5rem,2.4vw,2.25rem)] leading-[1.15]">{project.headline}</span>}
      />

      <section aria-label="Overview" className="container-site grid gap-12 py-20 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div className="flex flex-col gap-8">
          <p className="text-lg leading-relaxed text-white/75">{project.description}</p>
          <div className="flex flex-col gap-3">
            <h2 className="text-sm font-medium uppercase tracking-[0.14em] text-white/55">Stack</h2>
            <ul className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li key={tag} className="rounded-full border border-white/15 px-3 py-1 text-sm text-white/80">
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </div>
        {project.images.length > 0 && (
          <Reveal className="min-w-0">
            <ScreenViewer project={project} />
          </Reveal>
        )}
      </section>

      {next.slug !== project.slug && (
        <nav aria-label="Next project" className="container-site border-t border-border py-12">
          <Link
            to={paths.project(next.slug)}
            className="group flex items-center justify-between gap-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-on-dark"
          >
            <span className="flex flex-col gap-1">
              <span className="text-sm text-white/55">Next project</span>
              <span className="text-[clamp(2rem,4vw,3.5rem)] font-medium tracking-[-0.04em] text-white transition-colors group-hover:text-primary-on-dark">
                {next.title}
              </span>
            </span>
            <ArrowRight aria-hidden="true" className="h-8 w-8 shrink-0 text-white/60 transition-transform group-hover:translate-x-1" />
          </Link>
        </nav>
      )}

      <CtaBand title="Building something similar?" />
    </main>
  );
};
