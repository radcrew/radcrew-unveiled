import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import { Reveal } from "@components/motion/Reveal";
import { scrollSectionIntoView } from "@/lib/scroll-to-section";
import { EASE_OUT } from "@/lib/easing";
import { cn } from "@/lib/utils";

type Service = { title: string; description: string; capabilities: readonly string[] };

/**
 * Two groups: what we build from scratch, and how we help with software that
 * already exists. Ways to engage (product team, fixed scope, team extension)
 * live in How we work, not here.
 */
const serviceGroups: { label: string; intro: string; services: Service[] }[] = [
  {
    label: "Build",
    intro: "New products and features, from the first prototype to the hundredth release.",
    services: [
      {
        title: "AI products and agentic systems",
        description:
          "LLM features, retrieval and multi-step agents with tool use, built into your product with evaluation, guardrails and cost limits from day one.",
        capabilities: ["RAG and search", "Agents and tool use", "Evaluation and guardrails"],
      },
      {
        title: "Web platforms",
        description:
          "Frontend, backend and the infrastructure under them, from the first API to a platform with real traffic.",
        capabilities: ["React and Next.js", "APIs and microservices", "Cloud and DevOps"],
      },
      {
        title: "iOS and Android apps",
        description:
          "Native and cross-platform mobile apps, shipped to the App Store and Google Play and kept healthy after launch.",
        capabilities: ["iOS and Android", "Flutter", "Releases and store reviews"],
      },
      {
        title: "Blockchain and smart contracts",
        description:
          "Smart contracts, DeFi mechanics and full-stack dApps on EVM chains and Solana, tested before they hold real funds.",
        capabilities: ["EVM and Solana", "DeFi and NFTs", "Indexing and wallets"],
      },
    ],
  },
  {
    label: "Rescue and advise",
    intro: "Senior help for software that already exists and the team that owns it.",
    services: [
      {
        title: "Code and architecture audits",
        description:
          "A senior review of the code, architecture and security of what you run, ending in a prioritised fix list. Contracts that hold funds get a line-by-line review.",
        capabilities: ["Architecture review", "Security and contract review", "Launch readiness"],
      },
      {
        title: "Stalled project recovery",
        description:
          "We take over builds that stopped moving, including apps generated with AI tools, find what is actually broken and get them to production.",
        capabilities: ["Codebase takeover", "Hardening AI-built apps", "Edge cases and failure modes"],
      },
      {
        title: "Mentoring and technical leadership",
        description:
          "Fractional CTO and staff-level mentoring for your engineers: architecture decisions, code review and the problems that only appear under real load.",
        capabilities: ["Fractional CTO", "Team mentoring", "Hiring support"],
      },
    ],
  },
];

/** Every service in one numbered list, each remembering its group. */
const services = serviceGroups.flatMap((group) => group.services.map((service) => ({ ...service, group: group.label })));

const pad = (n: number) => String(n).padStart(2, "0");

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-on-dark focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** The panel beside the list: the open service's number, group and what it covers. */
const ServicePanel = ({ index }: { index: number }) => {
  const reduced = useReducedMotion();
  const service = services[index];
  return (
    <div className="relative flex min-h-[520px] flex-col justify-between overflow-hidden rounded-[28px] border border-white/10 p-8 md:p-10">
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(80% 70% at 70% 20%, rgb(74 99 255 / 0.28) 0%, rgb(74 99 255 / 0) 70%), radial-gradient(60% 50% at 10% 100%, rgb(154 125 255 / 0.16) 0%, rgb(154 125 255 / 0) 70%), hsl(var(--card))",
        }}
      />
      <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-70" />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={index}
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? undefined : { opacity: 0, y: -12 }}
          transition={{ duration: 0.4, ease: EASE_OUT }}
          className="relative flex flex-1 flex-col justify-between gap-10"
        >
          <div className="flex items-start justify-between gap-6">
            <span className="text-sm font-medium text-white/70">{service.group}</span>
            <span
              aria-hidden="true"
              className="font-display text-[clamp(5rem,9vw,8.5rem)] font-medium leading-[0.8] tracking-[-0.06em] text-transparent [-webkit-text-stroke:1.5px_rgb(157_178_255/0.55)]"
            >
              {pad(index + 1)}
            </span>
          </div>
          <div className="flex flex-col gap-5">
            <p className="font-display text-[1.75rem] font-medium leading-tight tracking-[-0.03em] text-white">{service.title}</p>
            <ul className="flex flex-col gap-2.5">
              {service.capabilities.map((capability) => (
                <li
                  key={capability}
                  className="glass-dark flex items-center gap-3 rounded-xl px-4 py-3 text-[0.9375rem] text-white/90"
                >
                  <Check aria-hidden="true" className="h-4 w-4 text-primary-on-dark" />
                  {capability}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export const Services = () => {
  const [open, setOpen] = useState(0);
  const reduced = useReducedMotion();
  const baseId = useId();
  let number = 0;

  return (
    <section id="services" aria-labelledby="services-heading" className="container-site pb-32 pt-8">
      <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
        <div className="flex min-w-0 flex-col">
          <div className="flex flex-col gap-5 pb-12">
            <p className="eyebrow">Services</p>
            <h2 id="services-heading" className="section-title">
              One senior team for <span className="accent-serif">every layer.</span>
            </h2>
          </div>

          {serviceGroups.map((group) => (
            <div key={group.label} className="pb-8 last:pb-0">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 pb-3 pt-6">
                <h3 className="text-sm font-medium uppercase tracking-[0.14em] text-white/60">{group.label}</h3>
                <p className="text-sm text-muted-foreground">{group.intro}</p>
              </div>
              <ul className="border-b border-border">
                {group.services.map((service) => {
                  const index = number;
                  number += 1;
                  const isOpen = open === index;
                  const panelId = `${baseId}-panel-${index}`;
                  return (
                    <li key={service.title} className="border-t border-border">
                      <h4>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => setOpen(index)}
                          className={cn(
                            "group flex w-full items-center gap-5 py-5 text-left transition-colors",
                            isOpen ? "text-primary-on-dark" : "text-white hover:text-primary-on-dark",
                            focusRing,
                          )}
                        >
                          <span className="w-6 shrink-0 font-mono text-[13px] text-white/60">{pad(index + 1)}</span>
                          <span className="flex-1 font-display text-[clamp(1.375rem,2.2vw,1.875rem)] font-medium leading-tight tracking-[-0.03em]">
                            {service.title}
                          </span>
                          <Plus
                            aria-hidden="true"
                            className={cn("h-5 w-5 shrink-0 transition-transform duration-300", isOpen && "rotate-45")}
                          />
                        </button>
                      </h4>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={panelId}
                            initial={reduced ? false : { height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={reduced ? undefined : { height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease: EASE_OUT }}
                            className="overflow-hidden"
                          >
                            <div className="flex flex-col gap-5 pb-7 pl-11 pr-4">
                              <p className="max-w-[54ch] text-[1.0625rem] leading-relaxed text-white/75">{service.description}</p>
                              <ul className="flex flex-wrap gap-2 lg:hidden">
                                {service.capabilities.map((capability) => (
                                  <li key={capability} className="rounded-full border border-white/15 px-3 py-1 text-sm text-white/80">
                                    {capability}
                                  </li>
                                ))}
                              </ul>
                              <button
                                type="button"
                                onClick={() => scrollSectionIntoView("contact")}
                                className={cn(
                                  "inline-flex items-center gap-2 self-start border-b border-white/40 pb-1 text-[0.9375rem] font-semibold text-white transition-colors hover:border-white",
                                  focusRing,
                                )}
                              >
                                Talk to an engineer
                                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                              </button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <Reveal className="hidden lg:block">
          <div className="sticky top-[calc(var(--site-header-height)+1.5rem)]">
            <ServicePanel index={open} />
          </div>
        </Reveal>
      </div>
    </section>
  );
};
