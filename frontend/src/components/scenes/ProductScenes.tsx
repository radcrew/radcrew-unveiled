import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Product-style scenes for the home page's "Inside RadCrew" bento and the
 * careers page's "Life at RadCrew" cards, built in markup rather than
 * photographed. Each is decorative: the card's caption says what it shows.
 * Content sits in the top of the card, since the caption covers the bottom.
 */

type SceneProps = {
  tint: string;
  /** Fills a wide bento cell instead of keeping the 4:5 card shape. */
  wide?: boolean;
  children: ReactNode;
};

const Scene = ({ tint, wide = false, children }: SceneProps) => (
  <div
    aria-hidden="true"
    className={`flex w-full flex-col gap-3 overflow-hidden p-5 pb-28 text-white transition-transform duration-700 ease-out group-hover:scale-[1.03] sm:p-6 ${
      wide ? "h-full min-h-[420px]" : "aspect-[4/5]"
    }`}
    style={{ background: `radial-gradient(120% 75% at 15% 0%, ${tint} 0%, #14171D 58%, #0E1014 100%)` }}
  >
    {children}
  </div>
);

const WindowBar = ({ children }: { children: ReactNode }) => (
  <div className="flex items-center gap-2 border-b border-white/10 px-3.5 py-2.5 font-mono text-[11px] text-white/60">
    <span className="h-2 w-2 rounded-full bg-white/20" />
    <span className="h-2 w-2 rounded-full bg-white/20" />
    <span className="h-2 w-2 rounded-full bg-white/20" />
    {children}
  </div>
);

const panel = "glass overflow-hidden rounded-xl !bg-[rgb(12_14_18/0.55)]";

const Cursor = ({ label, color }: { label: string; color: string }) => (
  <span className="relative inline-block h-[1.2em] w-0.5 align-[-3px]" style={{ background: color }}>
    <span
      className="absolute -top-[17px] left-0 whitespace-nowrap rounded-[4px] px-1.5 py-px font-sans text-[10px] font-medium text-[#0A0B0D]"
      style={{ background: color }}
    >
      {label}
    </span>
  </span>
);

const Check = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#5FD3B0" strokeWidth="1.8">
    <path d="M3 7.5 6 10l5-6" />
  </svg>
);

const Avatar = ({ from, to }: { from: string; to: string }) => (
  <span
    className="h-6 w-6 shrink-0 rounded-full border-2 border-[#15181E]"
    style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
  />
);

const DRIVER = "#8AA4FF";
const NAVIGATOR = "#5FD3B0";

export const PairingScene = () => (
  <Scene tint="#1E2740">
    <div className={panel}>
      <WindowBar>
        <span className="ml-1.5">settle.ts</span>
        <span className="ml-auto flex items-center gap-1.5 font-sans">
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: NAVIGATOR }} />2 editing
        </span>
      </WindowBar>
      <pre className="whitespace-pre px-4 py-4 font-mono text-[12px] leading-[1.95] text-[#D7DAE0]">
        <code>
          <span className="block">
            <span className="text-[#8AA4FF]">async function</span> <span className="text-[#F2C97D]">settle</span>(batch) {"{"}
          </span>
          <span className="block">
            {"  "}
            <span className="text-[#8AA4FF]">const</span> total = <span className="text-[#F2C97D]">sum</span>(batch);
          </span>
          <span className="block">
            {"  "}
            <span className="text-[#8AA4FF]">await</span>{" "}
            <span className="rounded-sm bg-[#5FD3B0]/25">
              ledger.<span className="text-[#F2C97D]">reserve</span>(total)
            </span>
            <Cursor label="Navigator" color={NAVIGATOR} />;
          </span>
          <span className="block">
            {"  "}
            <span className="text-[#8AA4FF]">for</span> (<span className="text-[#8AA4FF]">const</span> trade{" "}
            <span className="text-[#8AA4FF]">of</span> batch) {"{"}
          </span>
          <span className="block">
            {"    "}
            <span className="text-[#8AA4FF]">await</span> ledger.<span className="text-[#F2C97D]">apply</span>(trade
            <Cursor label="Driver" color={DRIVER} />
          </span>
          <span className="block">{"  }"}</span>
          <span className="block">{"}"}</span>
        </code>
      </pre>
    </div>
    <div className={`${panel} flex items-center gap-2 px-3.5 py-2.5 font-mono text-[11px] text-white/70`}>
      <span className="font-semibold text-[#5FD3B0]">PASS</span>
      settle.test.ts
      <span className="ml-auto text-white/50">14 tests</span>
    </div>
    <div className={`${panel} flex items-center gap-3 px-3.5 py-3 text-[12px]`}>
      <span className="flex -space-x-2">
        <Avatar from="#8AA4FF" to="#5B6CFF" />
        <Avatar from="#5FD3B0" to="#2F9E83" />
      </span>
      <span className="flex flex-col leading-tight">
        <span className="font-medium">Pairing call</span>
        <span className="text-[11px] text-white/50">Editor and terminal shared</span>
      </span>
      <span className="ml-auto flex h-4 items-end gap-[3px]">
        {[7, 13, 9, 15, 6].map((height, index) => (
          <span
            key={index}
            className="w-[3px] rounded-full bg-[#5FD3B0] motion-safe:animate-pulse-soft"
            style={{ height, animationDelay: `${index * 0.18}s` }}
          />
        ))}
      </span>
    </div>
  </Scene>
);

const blockStyles = {
  standup: { label: "", className: "bg-white/25" },
  focus: { label: "Focus", className: "bg-[#8AA4FF]/30 text-[#C9D5FF]" },
  pairing: { label: "Pairing", className: "bg-[#5FD3B0]/25 text-[#B7EEDC]" },
  review: { label: "Review", className: "bg-[#F2C97D]/25 text-[#F8E3B9]" },
  demo: { label: "Demo", className: "bg-[#C59BFF]/25 text-[#E3CFFF]" },
} as const;

type BlockKind = keyof typeof blockStyles;

/** A sample nine-to-five week in hours: a short standup each morning, then mostly focus time. */
const week: { day: string; blocks: [BlockKind, number][] }[] = [
  { day: "Mon", blocks: [["standup", 0.25], ["focus", 3.75], ["pairing", 2], ["focus", 2]] },
  { day: "Tue", blocks: [["standup", 0.25], ["focus", 4.75], ["review", 1], ["focus", 2]] },
  { day: "Wed", blocks: [["standup", 0.25], ["focus", 7.75]] },
  { day: "Thu", blocks: [["standup", 0.25], ["pairing", 2.75], ["focus", 5]] },
  { day: "Fri", blocks: [["standup", 0.25], ["focus", 4.75], ["demo", 1.5], ["review", 1.5]] },
];

export const FocusWeekScene = () => (
  <Scene tint="#251E3D">
    <div className={`${panel} flex flex-1 flex-col p-3.5`}>
      <div className="mb-3 flex items-center justify-between text-[12px]">
        <span className="font-medium">This week</span>
        <span className="text-white/50">09:00 to 17:00</span>
      </div>
      <div className="grid flex-1 grid-cols-5 gap-1.5">
        {week.map(({ day, blocks }) => (
          <div key={day} className="flex min-w-0 flex-col gap-1">
            <span className="pb-1 text-center text-[11px] text-white/55">{day}</span>
            {blocks.map(([kind, hours], index) => (
              <span
                key={index}
                className={`min-h-1 overflow-hidden rounded-[5px] px-1.5 pt-1 text-[10px] font-medium leading-tight ${blockStyles[kind].className}`}
                style={{ flexGrow: hours, flexBasis: 0 }}
              >
                {hours >= 1.5 ? blockStyles[kind].label : ""}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  </Scene>
);

export const ReviewScene = () => (
  <Scene tint="#1B2E2C">
    <div className={panel}>
      <WindowBar>
        <span className="ml-1.5">settle.ts</span>
        <span className="ml-auto font-sans">
          <span className="text-[#5FD3B0]">+1</span> <span className="text-[#FF9B9B]">−3</span>
        </span>
      </WindowBar>
      <pre className="whitespace-pre py-2 font-mono text-[12px] leading-[1.9]">
        <code>
          <span className="block bg-[#FF6B6B]/10 px-4 text-[#FFB4B4]">{"-  for (const trade of batch) {"}</span>
          <span className="block bg-[#FF6B6B]/10 px-4 text-[#FFB4B4]">{"-    await ledger.apply(trade);"}</span>
          <span className="block bg-[#FF6B6B]/10 px-4 text-[#FFB4B4]">{"-  }"}</span>
          <span className="block bg-[#5FD3B0]/10 px-4 text-[#B7EEDC]">{"+  await ledger.applyMany(batch);"}</span>
        </code>
      </pre>
    </div>
    <div className={`${panel} flex flex-col gap-2.5 p-3.5 text-[12px] leading-snug`}>
      <p className="flex gap-2.5">
        <Avatar from="#8AA4FF" to="#5B6CFF" />
        <span>
          <span className="block text-[11px] text-white/50">Reviewer</span>
          Nice. Can we add a test for an empty batch?
        </span>
      </p>
      <p className="flex gap-2.5">
        <Avatar from="#5FD3B0" to="#2F9E83" />
        <span>
          <span className="block text-[11px] text-white/50">Author</span>
          Added in the last commit.
        </span>
      </p>
      <span className="self-start rounded-full bg-[#5FD3B0]/20 px-2.5 py-1 text-[11px] font-medium text-[#B7EEDC]">
        Approved
      </span>
    </div>
    <div className={`${panel} flex flex-col gap-2 p-3.5 text-[12px] text-white/75`}>
      {["Lint", "Unit tests", "Preview deploy"].map((check) => (
        <span key={check} className="flex items-center gap-2">
          <Check />
          {check}
          <span className="ml-auto text-white/45">passed</span>
        </span>
      ))}
    </div>
  </Scene>
);

type Node = { id: string; label: string; x: number; y: number; w: number; accent?: boolean };

const nodes: Node[] = [
  { id: "web", label: "Web app", x: 16, y: 26, w: 92 },
  { id: "mobile", label: "Mobile app", x: 16, y: 150, w: 92 },
  { id: "api", label: "API", x: 186, y: 88, w: 84, accent: true },
  { id: "retrieval", label: "Retrieval", x: 340, y: 26, w: 96 },
  { id: "indexer", label: "Indexer", x: 340, y: 150, w: 96 },
  { id: "vectors", label: "pgvector", x: 500, y: 26, w: 88 },
  { id: "chain", label: "Chain RPC", x: 500, y: 150, w: 88 },
];

const NODE_HEIGHT = 32;
const byId = Object.fromEntries(nodes.map((node) => [node.id, node]));

/** Right edge of one box to the left edge of another, bent at the midpoint. */
const edge = (from: string, to: string) => {
  const a = byId[from];
  const b = byId[to];
  const x1 = a.x + a.w;
  const y1 = a.y + NODE_HEIGHT / 2;
  const x2 = b.x;
  const y2 = b.y + NODE_HEIGHT / 2;
  const mid = (x1 + x2) / 2;
  return `M${x1} ${y1} H${mid} V${y2} H${x2}`;
};

const edges: [string, string][] = [
  ["web", "api"],
  ["mobile", "api"],
  ["api", "retrieval"],
  ["api", "indexer"],
  ["retrieval", "vectors"],
  ["indexer", "chain"],
];

const Pin = ({ x, y, n }: { x: number; y: number; n: number }) => (
  <g>
    <circle cx={x} cy={y} r="10" fill="#F2C97D" />
    <text x={x} y={y + 3.5} textAnchor="middle" fontSize="10" fontWeight="600" fill="#0A0B0D">
      {n}
    </text>
  </g>
);

export const ArchitectureScene = () => (
  <Scene tint="#1E2740" wide>
    <div className={panel}>
      <WindowBar>
        <span className="ml-1.5">design-review / retrieval-service</span>
        <span className="ml-auto font-sans">2 comments</span>
      </WindowBar>
      <svg viewBox="0 0 604 208" className="block w-full px-3 py-4">
        {edges.map(([from, to]) => (
          <path
            key={`${from}-${to}`}
            d={edge(from, to)}
            fill="none"
            stroke="#8AA4FF"
            strokeOpacity="0.7"
            strokeWidth="1.4"
            strokeDasharray="4 4"
            className="motion-safe:animate-dash"
          />
        ))}
        {nodes.map((node) => (
          <g key={node.id}>
            <rect
              x={node.x}
              y={node.y}
              width={node.w}
              height={NODE_HEIGHT}
              rx="8"
              fill={node.accent ? "rgba(138,164,255,0.18)" : "rgba(255,255,255,0.06)"}
              stroke={node.accent ? "#8AA4FF" : "rgba(255,255,255,0.25)"}
            />
            <text x={node.x + node.w / 2} y={node.y + 20} textAnchor="middle" fontSize="12" fill="#E4E6EA">
              {node.label}
            </text>
          </g>
        ))}
        <Pin x={303} y={60} n={1} />
        <Pin x={470} y={184} n={2} />
      </svg>
    </div>
    <div className="grid gap-3 sm:grid-cols-2">
      {[
        { n: 1, who: "Reviewer", text: "Cache the query embedding? Most questions repeat." },
        { n: 2, who: "Tech lead", text: "The indexer needs retries before it talks to the chain." },
      ].map((comment) => (
        <div key={comment.n} className={`${panel} flex gap-2.5 p-3.5 text-[12px] leading-snug`}>
          <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#F2C97D] text-[10px] font-semibold text-[#0A0B0D]">
            {comment.n}
          </span>
          <span>
            <span className="block text-[11px] text-white/50">{comment.who}</span>
            {comment.text}
          </span>
        </div>
      ))}
    </div>
  </Scene>
);

const terminalLines: ReactNode[] = [
  <>
    <span className="text-[#5FD3B0]">$</span> yarn test
  </>,
  <>
    <span className="rounded-sm bg-[#5FD3B0] px-1 text-[#0A0B0D]">PASS</span> ledger/settle.test.ts
  </>,
  <>
    <span className="rounded-sm bg-[#5FD3B0] px-1 text-[#0A0B0D]">PASS</span> ledger/reserve.test.ts
  </>,
  <>
    <span className="rounded-sm bg-[#5FD3B0] px-1 text-[#0A0B0D]">PASS</span> api/routes.test.ts
  </>,
  <span className="text-white/60">Tests: 214 passed, 214 total</span>,
  <>
    <span className="text-[#5FD3B0]">$</span> git push origin batch-writes
  </>,
  <span className="text-[#8AA4FF]">Preview deploy ready</span>,
];

export const TerminalScene = () => {
  const reduced = useReducedMotion();
  return (
    <Scene tint="#251E3D">
      <span className="self-start rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[11px] text-white/75">
        Focus mode on, notifications paused
      </span>
      <div className={`${panel} flex-1`}>
        <WindowBar>
          <span className="ml-1.5">zsh: settle-service</span>
        </WindowBar>
        <motion.pre
          initial={reduced ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          variants={{ visible: { transition: { staggerChildren: 0.32 } } }}
          className="whitespace-pre px-4 py-4 font-mono text-[12px] leading-[2] text-[#D7DAE0]"
        >
          {terminalLines.map((line, index) => (
            <motion.span
              key={index}
              className="block"
              variants={{ hidden: { opacity: 0, y: 4 }, visible: { opacity: 1, y: 0 } }}
            >
              {line}
            </motion.span>
          ))}
          <span className="block">
            <span className="text-[#5FD3B0]">$</span>{" "}
            <span className="inline-block h-[1.1em] w-[0.6em] bg-[#D7DAE0] align-[-3px] motion-safe:animate-caret" />
          </span>
        </motion.pre>
      </div>
    </Scene>
  );
};

const shipped = [
  "Saved searches with email alerts",
  "Contract upgrade rehearsed on testnet",
  "Search results cached per query",
];

export const DemoScene = () => (
  <Scene tint="#1B2E2C" wide>
    <div className="grid flex-1 gap-3 sm:grid-cols-[1fr_1.15fr]">
      <div className={`${panel} flex flex-col gap-3 p-4 text-[12px]`}>
        <div className="flex items-center justify-between">
          <span className="font-medium">Friday demo</span>
          <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[11px] text-white/70">v0.14</span>
        </div>
        <p className="text-[11px] text-white/50">Shipped this week</p>
        {shipped.map((item) => (
          <span key={item} className="flex items-start gap-2 text-white/85">
            <span className="mt-px">
              <Check />
            </span>
            {item}
          </span>
        ))}
        <p className="mt-1 text-[11px] text-white/50">Next week</p>
        <span className="flex items-center gap-2 text-white/60">
          <span className="ml-[3px] mr-[3px] h-2 w-2 rounded-full border border-white/40" />
          Billing export
        </span>
      </div>
      <div className={`${panel} flex flex-col`}>
        <WindowBar>
          <span className="ml-1.5">preview.app</span>
          <span className="ml-auto flex items-center gap-1.5 font-sans">
            <span className="h-1.5 w-1.5 rounded-full bg-[#5FD3B0] motion-safe:animate-pulse-soft" />
            Live
          </span>
        </WindowBar>
        <div className="flex flex-1 flex-col gap-2.5 p-3.5">
          <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-[11px] text-white/55">
            <span className="h-2.5 w-2.5 rounded-full border border-white/40" />
            Offices near the river, under 400 m²
          </div>
          {[0.9, 0.75, 0.6].map((width, index) => (
            <div key={index} className="flex gap-2.5 rounded-lg bg-white/[0.04] p-2.5">
              <span className="h-10 w-14 shrink-0 rounded-md bg-gradient-to-br from-[#8AA4FF]/40 to-[#5FD3B0]/30" />
              <span className="flex flex-1 flex-col justify-center gap-1.5">
                <span className="h-2 rounded-full bg-white/25" style={{ width: `${width * 100}%` }} />
                <span className="h-2 w-2/5 rounded-full bg-white/10" />
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </Scene>
);
