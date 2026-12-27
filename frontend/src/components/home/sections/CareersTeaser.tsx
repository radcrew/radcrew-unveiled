import { Link } from "react-router-dom";
import { Reveal } from "@components/motion/Reveal";
import { Globe } from "@components/globe/Globe";
import { SamplePill } from "@components/SamplePill";
import { openRoles } from "@/content/careers";

export const CareersTeaser = () => (
  <section aria-labelledby="careers-heading" className="container-site pb-28 md:pb-32">
    <Reveal className="flex flex-wrap overflow-hidden rounded-2xl bg-muted">
      <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-5 p-7 md:p-14">
        <p className="eyebrow">Careers</p>
        <h2 id="careers-heading" className="text-[clamp(2rem,3.2vw,2.875rem)] font-medium leading-[1.06] tracking-[-0.035em]">
          Build real products <span className="accent-serif">with senior engineers.</span>
        </h2>
        <p className="text-muted-foreground">
          We are hiring engineers who want ownership, interesting problems and colleagues they learn from.
        </p>
        <ul className="border-b border-border">
          {openRoles.slice(0, 3).map((role) => (
            <li key={role.slug} className="flex justify-between gap-4 border-t border-border py-3.5">
              <span className="flex items-center gap-3">
                <Link to={`/careers/${role.slug}`} className="font-medium transition-colors hover:text-primary">
                  {role.title}
                </Link>
                <SamplePill note={role.sample} />
              </span>
              <span className="shrink-0 text-[0.9375rem] text-muted-foreground">{role.location}</span>
            </li>
          ))}
        </ul>
        <Link
          to="/careers"
          className="btn-primary self-start"
        >
          View all {openRoles.length} open roles
        </Link>
      </div>
      <figure className="relative m-0 min-h-[400px] min-w-0 flex-[1.1_1_480px] overflow-hidden bg-[radial-gradient(80%_90%_at_50%_100%,#24305F_0%,#14171D_62%,#0E1014_100%)]">
        <div className="absolute left-1/2 top-[9%] w-[min(108%,620px)] -translate-x-1/2">
          <Globe />
        </div>
        <figcaption className="glass-dark absolute bottom-5 left-5 flex items-center gap-2.5 rounded-full px-4 py-2.5 text-sm font-medium">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#5FD3B0] motion-safe:animate-pulse-soft" />
          Hiring now: {openRoles.length} remote roles
        </figcaption>
      </figure>
    </Reveal>
  </section>
);
