import { Check } from "lucide-react";
import type { EstimateOption } from "@/content/estimator";
import { cn } from "@/lib/utils";

type OptionButtonProps = {
  option: EstimateOption;
  selected: boolean;
  onToggle: () => void;
};

/** One answer to an estimator question; `aria-pressed` carries whether it is picked. */
export const OptionButton = ({ option, selected, onToggle }: OptionButtonProps) => (
  <button
    type="button"
    aria-pressed={selected}
    onClick={onToggle}
    className={cn(
      "flex h-full w-full items-start gap-4 rounded-2xl border p-5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-on-dark",
      selected ? "border-primary-on-dark bg-primary/15" : "border-white/10 bg-white/[0.02] hover:border-white/30",
    )}
  >
    <span
      aria-hidden="true"
      className={cn(
        "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border",
        selected ? "border-primary-on-dark bg-primary-on-dark text-background" : "border-white/30",
      )}
    >
      {selected && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
    </span>
    <span className="flex flex-col gap-1">
      <span className="font-medium text-white">{option.label}</span>
      {option.hint && <span className="text-sm leading-relaxed text-white/60">{option.hint}</span>}
    </span>
  </button>
);
