import { Reveal } from "@components/motion/Reveal";
import { SamplePill } from "@components/SamplePill";
import { crewCopy } from "@/content/company";
import { AgentCard } from "../AgentCard";

/** The core idea, straight after the hero: senior engineers in command, AI agents doing the miles between. */
export const Crew = () => (
  <section id="crew" aria-labelledby="crew-heading" className="relative overflow-hidden border-t border-white/10 text-white">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{ background: "radial-gradient(45% 60% at 80% 40%, rgb(74 99 255 / 0.18) 0%, rgb(74 99 255 / 0) 70%)" }}
    />
    <div className="container-site relative flex flex-col gap-20 py-28 md:py-36">
      <div className="grid items-center gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <p className="eyebrow">{crewCopy.eyebrow}</p>
            <SamplePill note={crewCopy.sample} />
          </div>
          <h2 id="crew-heading" className="section-title">
            {crewCopy.headline.lead} <span className="accent-serif">{crewCopy.headline.accent}</span>
          </h2>
          <p className="max-w-[52ch] text-lg leading-relaxed text-white/75">{crewCopy.lede}</p>
        </div>
        <Reveal from="left" delay={0.1}>
          <AgentCard steps={crewCopy.steps} />
        </Reveal>
      </div>

      <Reveal className="grid gap-x-16 gap-y-5 border-t border-white/10 pt-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <h3 className="text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-[1.08] tracking-[-0.035em]">
          {crewCopy.launch.headline.lead} <span className="accent-serif">{crewCopy.launch.headline.accent}</span>
        </h3>
        <p className="self-end text-lg leading-relaxed text-white/70">{crewCopy.launch.lede}</p>
      </Reveal>
    </div>
  </section>
);
