import { ArrowUpRight } from "lucide-react";
import type { CrewMember } from "@/content/crew";

/** Up to two letters for the badge: the site shows no photos of people. */
const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

/** One member of the crew: a monogram, what they do, and their GitHub. */
export const CrewCard = ({ member }: { member: CrewMember }) => (
  <article className="flex h-full flex-col gap-5 rounded-2xl border border-white/10 bg-white/[0.02] p-7">
    <div className="flex items-center gap-4">
      <span
        aria-hidden="true"
        className="grid h-14 w-14 shrink-0 place-items-center rounded-full font-display text-lg font-semibold text-white"
        style={{ background: "radial-gradient(circle at 30% 25%, rgb(125 140 255), rgb(46 60 160) 70%)" }}
      >
        {initials(member.name)}
      </span>
      <div className="flex min-w-0 flex-col">
        <h3 className="text-xl font-medium text-white">{member.name}</h3>
        <p className="text-sm text-white/60">{member.role}</p>
      </div>
    </div>
    <p className="flex-1 leading-relaxed text-white/75">{member.bio}</p>
    <ul aria-label={`${member.name}'s focus`} className="flex flex-wrap gap-2">
      {member.focus.map((area) => (
        <li key={area} className="rounded-full border border-white/15 px-3 py-1 text-sm text-white/80">
          {area}
        </li>
      ))}
    </ul>
    <a
      href={`https://github.com/${member.handle}`}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 self-start text-sm font-semibold text-primary-on-dark hover:text-white"
    >
      github.com/{member.handle}
      <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
    </a>
  </article>
);
