import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { CtaBand } from "@components/CtaBand";
import { PageHeader } from "@components/PageHeader";
import { PageSection } from "@components/PageSection";
import { SamplePill } from "@components/SamplePill";
import { Reveal } from "@components/motion/Reveal";
import { FeatureRow } from "@components/case-study/FeatureRow";
import { ProjectKindLabel } from "@components/work/ProjectKindLabel";
import { ScreenViewer } from "@components/work/ScreenViewer";
import { caseStudies } from "@/content/case-studies";
import { projects } from "@/content/projects";
import { paths, primaryCta } from "@/content/site-map";
import { NotFound } from "./NotFound";

const pad = (n: number) => String(n).padStart(2, "0");

/** A project's case study: the problem, how we built it, what it does, the stack, and where it stands. */
export const ProjectDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const index = projects.findIndex((p) => p.slug === slug);
  const study = slug ? caseStudies[slug] : undefined;
  if (index === -1 || !study) return <NotFound />;

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const sampleNote = [project.sample, study.sample].filter(Boolean).join(" ") || undefined;
  const withScreens = study.features.some((feature) => feature.image !== undefined);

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
            <SamplePill note={sampleNote} />
          </>
        }
        title={project.title}
        lede={<span className="accent-serif text-[clamp(1.5rem,2.4vw,2.25rem)] leading-[1.15]">{project.headline}</span>}
      >
        <p className="max-w-[60ch] text-lg leading-relaxed text-white/75">{project.description}</p>
        <dl className="flex flex-wrap gap-x-12 gap-y-4 border-t border-white/10 pt-6">
          {study.facts.map((fact) => (
            <div key={fact.label} className="flex flex-col gap-1">
              <dt className="text-sm text-white/50">{fact.label}</dt>
              <dd className="m-0 font-medium text-white">{fact.value}</dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-wrap gap-3 pt-2">
          {study.link && (
            <a href={study.link.href} target="_blank" rel="noopener noreferrer" className="btn-primary">
              {study.link.label}
              <ArrowUpRight aria-hidden="true" className="h-5 w-5" />
            </a>
          )}
          <Link to={primaryCta.to} className={study.link ? "btn-ghost" : "btn-primary"}>
            Build something similar
            <ArrowUpRight aria-hidden="true" className="h-5 w-5" />
          </Link>
        </div>
      </PageHeader>

      {project.images.length > 0 && (
        <Reveal className="container-site py-16">
          <ScreenViewer project={project} />
        </Reveal>
      )}

      <PageSection title="The challenge">
        <p className="max-w-[40ch] text-[clamp(1.5rem,2.4vw,2.125rem)] leading-[1.3] tracking-[-0.02em] text-white">{study.challenge}</p>
      </PageSection>

      <PageSection title="How we built it">
        <ol className="grid gap-x-10 gap-y-10 md:grid-cols-2">
          {study.approach.map((point, i) => (
            <li key={point.title} className="flex flex-col gap-2 border-t border-white/10 pt-5">
              <span className="font-mono text-[13px] text-white/50">{pad(i + 1)}</span>
              <h3 className="text-xl font-medium text-white">{point.title}</h3>
              <p className="leading-relaxed text-white/70">{point.detail}</p>
            </li>
          ))}
        </ol>
      </PageSection>

      <PageSection title="What it does">
        {withScreens ? (
          <ol className="flex flex-col gap-20">
            {study.features.map((feature, i) => (
              <FeatureRow key={feature.title} feature={feature} index={i} image={feature.image === undefined ? undefined : project.images[feature.image]} />
            ))}
          </ol>
        ) : (
          <ol className="grid gap-4 md:grid-cols-2">
            {study.features.map((feature, i) => (
              <li key={feature.title} className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-7">
                <span className="font-mono text-[13px] text-primary-on-dark">{pad(i + 1)}</span>
                <h3 className="text-xl font-medium text-white">{feature.title}</h3>
                <p className="leading-relaxed text-white/70">{feature.detail}</p>
              </li>
            ))}
          </ol>
        )}
      </PageSection>

      <PageSection title="Stack">
        <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 xl:grid-cols-4">
          {study.stack.map((layer) => (
            <div key={layer.layer} className="flex flex-col gap-3">
              <dt className="text-sm font-medium text-white/55">{layer.layer}</dt>
              <dd className="m-0 flex flex-wrap gap-2">
                {layer.items.map((item) => (
                  <span key={item} className="rounded-full border border-white/15 px-3 py-1 text-sm text-white/85">
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </PageSection>

      <PageSection title="Where it stands">
        <p className="max-w-[56ch] text-xl leading-relaxed text-white/80">{study.outcome}</p>
      </PageSection>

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
