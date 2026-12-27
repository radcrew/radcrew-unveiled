import { Reveal } from "@components/motion/Reveal";
import { EmbeddedTeamDiagram } from "../EmbeddedTeamDiagram";

const industries = [
  "Fintech and DeFi",
  "Real estate",
  "Gaming and consumer Web3",
  "Developer tools",
  "Data and AI products",
  "Education",
] as const;

export const Company = () => (
  <section
    id="company"
    aria-labelledby="company-heading"
    className="container-site flex flex-wrap items-center gap-x-[72px] gap-y-12 py-28 md:py-32"
  >
    <Reveal className="min-w-0 flex-[1.25_1_520px]">
      <EmbeddedTeamDiagram />
    </Reveal>
    <div className="flex min-w-0 flex-[1_1_400px] flex-col gap-6">
      <p className="eyebrow">Company</p>
      <h2 id="company-heading" className="text-[clamp(2.125rem,3.4vw,3rem)] font-medium leading-[1.06] tracking-[-0.035em]">
        One senior team, <span className="accent-serif">from architecture to launch.</span>
      </h2>
      <p className="text-muted-foreground">
        We keep teams small and experienced. No hand-offs to juniors and no subcontracting, so decisions stay with the
        people who write the code.
      </p>
      <div className="flex flex-col gap-2.5 pt-2">
        <p className="text-sm font-medium text-muted-foreground">Industries we know well</p>
        <ul className="grid grid-cols-2 gap-x-6 border-b border-border">
          {industries.map((industry) => (
            <li key={industry} className="border-t border-border py-2.5">
              {industry}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);
