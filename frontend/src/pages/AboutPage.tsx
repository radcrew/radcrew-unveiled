import { CrewCard } from "@components/CrewCard";
import { CtaBand } from "@components/CtaBand";
import { PageHeader } from "@components/PageHeader";
import { PageSection } from "@components/PageSection";
import { SamplePill } from "@components/SamplePill";
import { Reveal } from "@components/motion/Reveal";
import { About } from "@components/home/sections/About";
import { Company } from "@components/home/sections/Company";
import { HowWeWork } from "@components/home/sections/HowWeWork";
import { Technology } from "@components/home/sections/Technology";
import { aboutStory } from "@/content/company";
import { crew } from "@/content/crew";

/** The company page: what the name stands for, what the crew holds to, who they are, and how they work. */
export const AboutPage = () => (
  <main className="min-h-[100dvh] bg-background">
    <PageHeader
      eyebrow={
        <>
          About
          <SamplePill note={aboutStory.sample} />
        </>
      }
      title={
        <>
          {aboutStory.headline.lead} <span className="accent-serif">{aboutStory.headline.accent}</span>
        </>
      }
      lede={
        <div className="flex flex-col gap-4">
          {aboutStory.story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      }
    />

    <PageSection title="What we hold to" aside={<SamplePill note={aboutStory.sample} />}>
      <ol className="grid gap-x-10 gap-y-10 md:grid-cols-2">
        {aboutStory.values.map((value, index) => (
          <li key={value.title} className="flex flex-col gap-2 border-t border-white/10 pt-5">
            <span className="font-mono text-[13px] text-primary-on-dark">{String(index + 1).padStart(2, "0")}</span>
            <h3 className="text-xl font-medium text-white">{value.title}</h3>
            <p className="leading-relaxed text-white/70">{value.detail}</p>
          </li>
        ))}
      </ol>
    </PageSection>

    <section id="crew" aria-labelledby="crew-title" className="container-site flex flex-col gap-10 border-t border-border py-20">
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <p className="eyebrow">The crew</p>
            <SamplePill note={crew.find((member) => member.sample)?.sample} />
          </div>
          <h2 id="crew-title" className="section-title">
            The people <span className="accent-serif">at the controls.</span>
          </h2>
        </div>
        <p className="max-w-[44ch] text-muted-foreground">The core crew. More engineers join this page as they agree to be listed.</p>
      </div>
      <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {crew.map((member, index) => (
          <li key={member.handle}>
            <Reveal delay={index * 0.06} className="h-full">
              <CrewCard member={member} />
            </Reveal>
          </li>
        ))}
      </ul>
    </section>

    <About />
    <HowWeWork />
    <Company />
    <Technology />
    <CtaBand />
  </main>
);
