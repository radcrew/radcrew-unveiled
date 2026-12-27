import { Reveal } from "@components/motion/Reveal";

const engagementModels = [
  {
    title: "Product team",
    description: "A complete senior team owns the product from architecture to launch.",
    detail: "From a 3-month MVP to a multi-year product.",
  },
  {
    title: "Fixed-scope project",
    description: "A defined deliverable, such as an MVP or a security review, at a fixed price.",
    detail: "Priced up front once Discover has set the scope.",
  },
  {
    title: "Team extension",
    description: "Senior engineers join your team, your standups and your review process.",
    detail: "The engineers you meet on the first call are the ones who join.",
  },
] as const;

const phases = [
  { title: "Discover", description: "Architecture review, constraints and a scoped estimate." },
  { title: "Build", description: "Weekly working demos, with tests written alongside the code." },
  { title: "Ship", description: "Production deploy, runbooks, monitoring and alerts." },
  { title: "Partner", description: "We stay on to scale the product and the team." },
] as const;

export const HowWeWork = () => (
  <section aria-labelledby="how-heading" className="relative overflow-hidden border-t border-white/10 text-white">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{
        background:
          "radial-gradient(50% 60% at 15% 0%, rgb(74 99 255 / 0.16) 0%, rgb(74 99 255 / 0) 70%)",
      }}
    />
    <div className="container-site relative flex flex-col gap-16 py-28 md:gap-20 md:py-36">
      <div className="flex flex-wrap items-end gap-x-12 gap-y-6">
        <div className="flex flex-[1.4_1_480px] flex-col gap-5">
          <p className="eyebrow">How we work</p>
          <h2 id="how-heading" className="section-title">
            Three ways to <span className="accent-serif">work with us.</span>
          </h2>
        </div>
        <p className="flex-[1_1_360px] text-lg leading-relaxed text-muted-foreground">
          We recommend fixed price or time and materials based on how certain the scope is. You can stop at any sprint
          boundary, and everything we build is yours.
        </p>
      </div>

      <Reveal className="grid border-y border-white/10 md:grid-cols-3">
        {engagementModels.map((model, index) => (
          <div
            key={model.title}
            className="spotlight flex flex-col gap-4 py-10 md:px-10 md:first:pl-0 md:last:pr-0 [&:not(:first-child)]:border-t [&:not(:first-child)]:border-white/10 md:[&:not(:first-child)]:border-l md:[&:not(:first-child)]:border-t-0"
          >
            <span className="font-mono text-[13px] text-primary-on-dark">{String(index + 1).padStart(2, "0")}</span>
            <h3 className="text-[1.875rem] font-medium leading-tight tracking-[-0.03em]">{model.title}</h3>
            <p className="text-[1.0625rem] leading-relaxed text-white/75">{model.description}</p>
            <p className="mt-auto pt-2 text-sm text-muted-foreground">{model.detail}</p>
          </div>
        ))}
      </Reveal>

      <Reveal>
        <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {phases.map((phase, index) => (
            <li key={phase.title} className="relative flex flex-col gap-3 pt-7">
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-white/15" />
              <span aria-hidden="true" className="absolute left-0 top-[-4px] h-2 w-2 rounded-full bg-primary-on-dark shadow-[0_0_12px_rgb(157_178_255/0.9)]" />
              <span className="text-sm font-medium text-white/60">Step {index + 1}</span>
              <h3 className="text-2xl font-medium tracking-[-0.02em]">{phase.title}</h3>
              <p className="text-[0.9375rem] leading-relaxed text-muted-foreground">{phase.description}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </div>
  </section>
);
