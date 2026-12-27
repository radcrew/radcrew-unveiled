import { CtaBand } from "@components/CtaBand";
import { PageHeader } from "@components/PageHeader";
import { Reveal } from "@components/motion/Reveal";
import { ProjectCard } from "@components/work/ProjectCard";
import { projects } from "@/content/projects";

export const WorkIndex = () => (
  <main className="min-h-[100dvh] bg-background">
    <PageHeader
      eyebrow="Work"
      title={
        <>
          Products we <span className="accent-serif">built and shipped.</span>
        </>
      }
      lede="Our own products, and projects we built for clients."
    />
    <ul className="container-site grid gap-x-8 gap-y-14 py-16 md:grid-cols-2">
      {projects.map((project, index) => (
        <li key={project.slug}>
          <Reveal delay={(index % 2) * 0.08}>
            <ProjectCard project={project} headingLevel="h2" />
          </Reveal>
        </li>
      ))}
    </ul>
    <CtaBand />
  </main>
);
