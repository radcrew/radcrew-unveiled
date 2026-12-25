import { Reveal } from "@components/motion/Reveal";
import dataCenter from "@/assets/site/data-center.webp";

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
  <section aria-labelledby="how-heading" className="relative overflow-hidden bg-graphite text-white">
    <img src={dataCenter} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-60" />
    <div
      aria-hidden="true"
      className="absolute inset-0"
      style={{
        background:
          "linear-gradient(180deg, rgb(17 19 23 / 0.55) 0%, rgb(17 19 23 / 0.78) 55%, rgb(17 19 23 / 0.95) 100%)",
      }}
    />
    <div className="container-site relative flex flex-col gap-16 py-28 md:gap-[72px] md:py-32">
      <div className="flex flex-wrap gap-x-12 gap-y-6">
        <div className="flex flex-[1_1_420px] flex-col gap-3.5">
          <p className="section-label text-white/60">How we work</p>
          <h2 id="how-heading" className="section-title">
            Three ways to work with us
          </h2>
        </div>
        <p className="flex-[1_1_420px] self-end text-[#B4B8C0]">
          We recommend fixed price or time and materials based on how certain the scope is. You can stop at any sprint
          boundary, and everything we build is yours.
        </p>
      </div>

      <Reveal className="grid gap-4 md:grid-cols-3">
        {engagementModels.map((model) => (
          <div
            key={model.title}
            className="glass spotlight flex flex-col gap-3.5 rounded-2xl p-8 transition-transform duration-500 hover:-translate-y-1 md:p-9"
          >
            <h3 className="text-2xl font-medium tracking-[-0.02em]">{model.title}</h3>
            <p className="text-[#B4B8C0]">{model.description}</p>
            <p className="text-sm text-white/60">{model.detail}</p>
          </div>
        ))}
      </Reveal>

      <Reveal>
        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {phases.map((phase, index) => (
            <li key={phase.title} className="flex flex-col gap-2.5 border-t border-white/20 pt-5">
              <span className="font-mono text-[13px] text-primary-on-dark">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="text-xl font-medium">{phase.title}</h3>
              <p className="text-[0.9375rem] text-[#B4B8C0]">{phase.description}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </div>
  </section>
);
