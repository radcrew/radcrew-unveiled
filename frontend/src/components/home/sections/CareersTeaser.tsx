import { Link } from "react-router-dom";
import { Reveal } from "@components/motion/Reveal";
import teamStandup from "@/assets/site/team-standup.webp";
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
        <ul className="border-b border-[#DADDE2]">
          {placeholderRoles.slice(0, 3).map((role) => (
            <li key={role.slug} className="flex justify-between gap-4 border-t border-[#DADDE2] py-3.5">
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
      <figure className="relative m-0 min-h-[360px] min-w-0 flex-[1.1_1_480px]">
        <img
          src={teamStandup}
          alt="Engineers in a relaxed stand-up around a table"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-[64%_center]"
        />
        <figcaption className="glass-dark absolute bottom-5 left-5 flex items-center gap-2.5 rounded-full px-4 py-2.5 text-sm font-medium">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#5FD3B0] motion-safe:animate-pulse-soft" />
          Hiring now: {placeholderRoles.length} remote roles
        </figcaption>
      </figure>
    </Reveal>
  </section>
);
