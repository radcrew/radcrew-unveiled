import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { CtaBand } from "@components/CtaBand";
import { FaqList } from "@components/FaqList";
import { PageHeader } from "@components/PageHeader";
import { PageSection } from "@components/PageSection";
import { SamplePill } from "@components/SamplePill";
import { Reveal } from "@components/motion/Reveal";
import { ProjectCard } from "@components/work/ProjectCard";
import { phases } from "@/content/process";
import { projects } from "@/content/projects";
import { servicePages } from "@/content/service-pages";
import { services } from "@/content/services";
import { paths, primaryCta } from "@/content/site-map";
import { techByName } from "@/content/technology";
import { NotFound } from "./NotFound";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * One service: what it is and covers, what it produces, how we run it, the
 * stack and the work behind it, its questions, and the other services in its group.
 */
export const ServiceDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = services.find((s) => s.slug === slug);
  const page = slug ? servicePages[slug] : undefined;
  if (!service || !page) return <NotFound />;

  const siblings = services.filter((s) => s.group === service.group && s.slug !== service.slug);
  const related = projects.filter((project) => page.projects.includes(project.slug));
  const tech = page.tech.flatMap((name) => techByName.get(name) ?? []);

  return (
    <main className="min-h-[100dvh] bg-background">
      <PageHeader
        eyebrow={
          <>
            <Link to={paths.services} className="inline-flex items-center gap-2 hover:text-white">
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              Services
            </Link>
            <span aria-hidden="true">/</span>
            <span>{service.group}</span>
          </>
        }
        title={service.title}
        lede={service.description}
      >
        <ul aria-label="What it covers" className="flex flex-wrap gap-2 pt-2">
          {service.capabilities.map((capability) => (
            <li key={capability} className="rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-sm text-white/85">
              {capability}
            </li>
          ))}
        </ul>
        <div className="pt-2">
          <Link to={primaryCta.to} className="btn-primary">
            {primaryCta.label}
            <ArrowUpRight aria-hidden="true" className="h-5 w-5" />
          </Link>
        </div>
      </PageHeader>

      <PageSection title="What you get" aside={<SamplePill note={page.sample} />}>
        <ol className="grid gap-4 md:grid-cols-2">
          {page.deliverables.map((deliverable, index) => (
            <li key={deliverable.title}>
              <Reveal delay={(index % 2) * 0.06} className="h-full">
                <div className="flex h-full flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-7">
                  <span className="font-mono text-[13px] text-primary-on-dark">{pad(index + 1)}</span>
                  <h3 className="text-xl font-medium tracking-[-0.02em] text-white">{deliverable.title}</h3>
                  <p className="leading-relaxed text-white/70">{deliverable.detail}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </PageSection>

      <PageSection title="How we run it">
        <ol className="grid border-y border-white/10 sm:grid-cols-2 xl:grid-cols-4">
          {phases.map((phase, index) => (
            <li key={phase.title} className="flex flex-col gap-2 border-white/10 py-6 sm:px-6 sm:first:pl-0 xl:border-l xl:first:border-l-0">
              <span className="font-mono text-[13px] text-white/50">{pad(index + 1)}</span>
              <h3 className="text-lg font-medium text-white">{phase.title}</h3>
              <p className="text-white/65">{phase.description}</p>
            </li>
          ))}
        </ol>
      </PageSection>

      {tech.length > 0 && (
        <PageSection title="Stack we use">
          <ul className="flex flex-wrap gap-3">
            {tech.map((item) => (
              <li key={item.name} className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-white/85">
                <img src={`/tech/${item.logo}.svg`} alt="" width={18} height={18} loading="lazy" className="h-[18px] w-[18px] opacity-80 brightness-0 invert" />
                {item.name}
              </li>
            ))}
          </ul>
        </PageSection>
      )}

      {related.length > 0 && (
        <PageSection title="Work behind it">
          <ul className="grid gap-x-8 gap-y-12 md:grid-cols-2">
            {related.map((project) => (
              <li key={project.slug}>
                <ProjectCard project={project} headingLevel="h3" />
              </li>
            ))}
          </ul>
        </PageSection>
      )}

      <PageSection title="Questions" aside={<SamplePill note={page.sample} />}>
        <FaqList faqs={page.faqs} />
      </PageSection>

      {siblings.length > 0 && (
        <PageSection title={`Also in ${service.group.toLowerCase()}`}>
          <ul className="border-b border-border">
            {siblings.map((sibling) => (
              <li key={sibling.slug} className="border-t border-border">
                <Link
                  to={paths.service(sibling.slug)}
                  className="group flex items-center justify-between gap-6 py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-on-dark"
                >
                  <span className="text-2xl font-medium tracking-[-0.03em] text-white transition-colors group-hover:text-primary-on-dark">
                    {sibling.title}
                  </span>
                  <span className="hidden text-white/55 md:block">{sibling.summary}</span>
                  <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0 text-white/60 transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </PageSection>
      )}

      <CtaBand />
    </main>
  );
};
