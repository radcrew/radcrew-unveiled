const radcrew = ["Tech lead", "Senior engineer", "Senior engineer"] as const;
const yours = ["Your repository", "Your standups", "Your code review", "Your roadmap"] as const;

/** Dashes that travel down a line, one per column of the row it hangs from. */
const Connectors = ({ count, className }: { count: number; className: string }) => (
  <div className={`grid h-10 w-full ${className}`}>
    {Array.from({ length: count }, (_, index) => (
      <span
        key={index}
        className="mx-auto h-full w-px bg-[linear-gradient(to_bottom,#8AA4FF_50%,transparent_50%)] bg-[length:1px_10px] motion-safe:animate-flow"
      />
    ))}
  </div>
);

const chip = "rounded-full border px-3 py-2 text-center text-[13px] leading-tight sm:px-4";

/**
 * How an engagement is wired: RadCrew's engineers work inside the client's own
 * repository and rituals rather than beside them. Decorative, since the copy
 * next to it says the same in words.
 */
export const EmbeddedTeamDiagram = () => (
  <div
    aria-hidden="true"
    className="relative overflow-hidden rounded-2xl border border-white/10 bg-[radial-gradient(80%_60%_at_50%_0%,#1E2740_0%,#101215_70%)] p-5 sm:p-8"
  >
    <div className="bg-grid absolute inset-0" />
    <div className="relative flex flex-col items-center">
      <p className="mb-3 text-[13px] font-medium text-white/60">RadCrew</p>
      <div className="grid w-full grid-cols-3 gap-2">
        {radcrew.map((role, index) => (
          <span key={index} className={`${chip} flex items-center justify-center gap-2 border-[#8AA4FF]/40 bg-[#8AA4FF]/10`}>
            <span className="hidden h-2 w-2 shrink-0 rounded-full bg-[#8AA4FF] sm:block" />
            {role}
          </span>
        ))}
      </div>
      <Connectors count={3} className="grid-cols-3" />
      <div className="glass flex w-full items-center justify-center gap-2.5 rounded-xl px-4 py-3.5 text-sm font-medium">
        <span className="h-2 w-2 rounded-full bg-[#5FD3B0] motion-safe:animate-pulse-soft" />
        Embedded in your process
      </div>
      <Connectors count={4} className="grid-cols-2 sm:grid-cols-4 [&>*:nth-child(n+3)]:hidden sm:[&>*:nth-child(n+3)]:block" />
      <div className="grid w-full grid-cols-2 gap-2 sm:grid-cols-4">
        {yours.map((item) => (
          <span key={item} className={`${chip} border-white/15 bg-white/[0.05]`}>
            {item}
          </span>
        ))}
      </div>
      <p className="mt-3 text-[13px] font-medium text-white/60">Your team</p>
    </div>
    <div className="relative mt-8 flex flex-wrap justify-between gap-x-6 gap-y-2 rounded-[14px] border border-white/10 bg-white/[0.04] px-5 py-4 text-[0.9375rem] font-medium">
      <span>Senior engineers only</span>
      <span>No hand-offs</span>
      <span>No subcontracting</span>
    </div>
  </div>
);
