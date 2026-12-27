import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import type { CrewStep } from "@/content/company";
import { cn } from "@/lib/utils";

const STEP_MS = 1800;

/**
 * The agent's flight panel: it works through the steps one at a time while the
 * card is on screen. With reduced motion it shows every step as done.
 */
export const AgentCard = ({ steps }: { steps: CrewStep[] }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!inView || reduced) return;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % steps.length), STEP_MS);
    return () => window.clearInterval(timer);
  }, [inView, reduced, steps.length]);

  const current = reduced ? steps.length : active;

  return (
    <div ref={ref} className="glass-dark relative overflow-hidden rounded-[24px] p-6 md:p-7">
      <div className="flex items-center gap-2.5 border-b border-white/10 pb-4 font-mono text-[13px]">
        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#7DF0E8] shadow-[0_0_10px_#7DF0E8] motion-safe:animate-pulse" />
        <span className="font-medium text-white">RC-1</span>
        <span className="text-white/50">autopilot</span>
        <span className="ml-auto text-white/60">Crew in command</span>
      </div>
      <ol className="flex flex-col gap-1 pt-4">
        {steps.map((step, index) => {
          const done = index < current;
          const isActive = index === current;
          return (
            <li
              key={step.title}
              aria-current={isActive ? "step" : undefined}
              className={cn(
                "flex items-center gap-4 rounded-xl px-3 py-3 transition-colors duration-500",
                isActive && "bg-primary-on-dark/[0.12]",
              )}
            >
              <span
                className={cn(
                  "grid h-7 w-7 shrink-0 place-items-center rounded-full border font-mono text-xs transition-colors duration-500",
                  done && "border-[#7DF0E8]/60 bg-[#7DF0E8]/10 text-[#7DF0E8]",
                  isActive && "border-primary-on-dark text-white",
                  !done && !isActive && "border-white/20 text-white/50",
                )}
              >
                {done ? <Check aria-hidden="true" className="h-3.5 w-3.5" /> : index + 1}
              </span>
              <span className="flex min-w-0 flex-col">
                <span className={cn("font-medium transition-colors duration-500", isActive || done ? "text-white" : "text-white/60")}>
                  {step.title}
                </span>
                <span className="text-sm text-white/55">{step.detail}</span>
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
};
