import { Link } from "react-router-dom";
import { Reveal } from "@components/motion/Reveal";
import { Globe } from "@components/globe/Globe";
import { placeholderRoles } from "../placeholder-content";

export const CareersTeaser = () => (
  <section aria-labelledby="careers-heading" className="container-site pb-28 md:pb-32">
    <Reveal className="flex flex-wrap overflow-hidden rounded-2xl bg-muted">
      <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-5 p-7 md:p-14">
        <p className="section-label">Careers</p>
        <h2 id="careers-heading" className="text-[clamp(2rem,3.2vw,2.875rem)] font-medium leading-[1.06] tracking-[-0.035em]">
          Build real products with senior engineers
        </h2>
        <p className="text-muted-foreground">
          We are hiring engineers who want ownership, interesting problems and colleagues they learn from.
        </p>
        <ul className="border-b border-border">
          {placeholderRoles.slice(0, 3).map((role) => (
            <li key={role.slug} className="flex justify-between gap-4 border-t border-border py-3.5">
              <Link to={`/careers/${role.slug}`} className="font-medium transition-colors hover:text-primary">
                {role.title}
              </Link>
              <span className="shrink-0 text-[0.9375rem] text-muted-foreground">{role.location}</span>
            </li>
          ))}
        </ul>
        <Link
          to="/careers"
          className="inline-flex min-h-12 items-center self-start rounded-lg bg-foreground px-5 font-medium text-background transition-colors hover:bg-foreground/90"
        >
          View all {placeholderRoles.length} open roles
        </Link>
      </div>
      <figure className="relative m-0 min-h-[400px] min-w-0 flex-[1.1_1_480px] overflow-hidden bg-[radial-gradient(80%_90%_at_50%_100%,#24305F_0%,#14171D_62%,#0E1014_100%)]">
        <div className="absolute left-1/2 top-[9%] w-[min(108%,620px)] -translate-x-1/2">
          <Globe />
        </div>
        <figcaption className="glass-dark absolute bottom-5 left-5 flex items-center gap-2.5 rounded-full px-4 py-2.5 text-sm font-medium">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#5FD3B0] motion-safe:animate-pulse-soft" />
          Hiring now: {placeholderRoles.length} remote roles
        </figcaption>
      </figure>
    </Reveal>
  </section>
);
