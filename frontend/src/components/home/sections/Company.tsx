import { Reveal } from "@components/motion/Reveal";
import engineeringOffice from "@/assets/site/engineering-office.webp";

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
      <figure className="group relative m-0 overflow-hidden rounded-2xl bg-graphite">
        <img
          src={engineeringOffice}
          alt="Engineers at work in the RadCrew office"
          loading="lazy"
          className="block aspect-[16/11] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <figcaption className="glass-dark absolute inset-x-5 bottom-5 flex flex-wrap justify-between gap-x-6 gap-y-2 rounded-[14px] px-5 py-4 text-[0.9375rem] font-medium">
          <span>Senior engineers only</span>
          <span>No hand-offs</span>
          <span>No subcontracting</span>
        </figcaption>
      </figure>
    </Reveal>
    <div className="flex min-w-0 flex-[1_1_400px] flex-col gap-6">
      <p className="section-label">Company</p>
      <h2 id="company-heading" className="text-[clamp(2.125rem,3.4vw,3rem)] font-medium leading-[1.06] tracking-[-0.035em]">
        One senior team, from architecture to launch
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
