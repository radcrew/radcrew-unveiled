import { cn } from "@/lib/utils";

/**
 * Marks content that is not real yet, so a draft is never read as a claim. Pass the item's
 * `sample` note: the pill renders only when there is one, and the note shows on hover.
 * `docs/sample-content.md` lists every sample item.
 */
export const SamplePill = ({ note, className }: { note?: string; className?: string }) =>
  note ? (
    <span
      title={note}
      className={cn(
        "inline-flex shrink-0 items-center rounded-full border border-amber-300/40 bg-amber-300/10 px-2.5 py-0.5 text-xs font-medium tracking-wide text-amber-200",
        className,
      )}
    >
      Sample
    </span>
  ) : null;
