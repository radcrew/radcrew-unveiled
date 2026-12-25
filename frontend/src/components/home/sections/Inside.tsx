import { Reveal } from "@components/motion/Reveal";
import { ArchitectureScene, DemoScene, PairingScene, TerminalScene } from "@components/scenes/ProductScenes";

const Caption = ({ title, detail }: { title: string; detail: string }) => (
  <figcaption className="glass-dark absolute inset-x-4 bottom-4 flex flex-col gap-0.5 rounded-[14px] px-4 py-3.5">
    <span className="font-medium">{title}</span>
    <span className="text-sm text-white/75">{detail}</span>
  </figcaption>
);

const cell = "group relative m-0 overflow-hidden rounded-[18px] border border-white/10 bg-graphite";

export const Inside = () => (
  <section aria-labelledby="inside-heading" className="container-site flex flex-col gap-10 py-28 md:py-32">
    <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
      <div className="flex max-w-[720px] flex-col gap-3.5">
        <p className="section-label">Inside RadCrew</p>
        <h2 id="inside-heading" className="section-title">
          The people you meet are the people who build
        </h2>
      </div>
      <p className="max-w-[440px] text-muted-foreground">
        Deep work on hard problems, design reviews before code is written, pair programming on the tricky parts, and a
        working demo with your team every week.
      </p>
    </div>

    <Reveal className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <figure className={`${cell} md:col-span-2`}>
        <ArchitectureScene />
        <Caption title="Architecture review" detail="Designs are reviewed before any code is written." />
      </figure>
      <figure className={cell}>
        <PairingScene />
        <Caption title="Pair programming" detail="Two senior engineers on the tricky parts." />
      </figure>
      <figure className={cell}>
        <TerminalScene />
        <Caption title="Deep work" detail="Long, uninterrupted blocks for hard problems." />
      </figure>
      <figure className={`${cell} md:col-span-2`}>
        <DemoScene />
        <Caption title="Weekly demo" detail="Working software in front of your team every week." />
      </figure>
    </Reveal>
  </section>
);
