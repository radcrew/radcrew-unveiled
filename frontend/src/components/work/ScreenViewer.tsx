import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { EASE_OUT } from "@/lib/easing";
import { cn } from "@/lib/utils";
import type { Project } from "@/content/projects";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-on-dark focus-visible:ring-offset-2 focus-visible:ring-offset-background";

type ScreenViewerProps = {
  project: Project;
  /** The device around the screenshots: a browser window, or a laptop on the home page. */
  frame?: "browser" | "laptop";
};

/** Steps through the project's real screenshots inside a browser window or a laptop. */
export const ScreenViewer = ({ project, frame = "browser" }: ScreenViewerProps) => {
  const shots = project.images;
  const [shown, setShown] = useState(0);
  const reduced = useReducedMotion();
  if (shots.length === 0) return null;
  const go = (step: number) => setShown((current) => (current + step + shots.length) % shots.length);

  const screen = (
    <div className="relative aspect-[16/10] overflow-hidden bg-white">
      <AnimatePresence initial={false}>
        <motion.img
          key={shown}
          src={shots[shown]}
          alt={`${project.title}, screen ${shown + 1} of ${shots.length}`}
          loading="lazy"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="absolute inset-0 h-full w-full object-cover object-left-top"
        />
      </AnimatePresence>
    </div>
  );

  return (
    <div className="flex flex-col items-center gap-6">
      {frame === "laptop" ? (
        <div className="w-full px-[5%]">
          {/* The lid: a thin bezel and a notch around the screen. */}
          <div className="relative rounded-t-[18px] border border-white/15 bg-[#07080D] p-[2.2%] pt-[2.8%] shadow-[0_50px_120px_-40px_rgb(0_0_0/0.9)]">
            <span aria-hidden="true" className="absolute left-1/2 top-0 h-[2.2%] min-h-[6px] w-[14%] -translate-x-1/2 rounded-b-md bg-[#07080D]" />
            <div className="overflow-hidden rounded-[4px]">{screen}</div>
          </div>
          {/* The base, a little wider than the lid, with the thumb groove. */}
          <div aria-hidden="true" className="relative -mx-[5.5%] h-3.5 rounded-b-[14px] bg-gradient-to-b from-[#C9CED9] to-[#7E8496]">
            <span className="absolute left-1/2 top-0 h-1.5 w-[16%] -translate-x-1/2 rounded-b-md bg-[#9BA1B0]" />
          </div>
        </div>
      ) : (
        <div className="w-full overflow-hidden rounded-[18px] border border-white/15 bg-[#0C1022] shadow-[0_40px_100px_-30px_rgb(0_0_0/0.85),0_0_0_6px_rgb(255_255_255/0.03)]">
          <div aria-hidden="true" className="flex h-9 items-center gap-1.5 border-b border-white/10 px-4">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          </div>
          {screen}
        </div>
      )}
      {shots.length > 1 && (
        <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] p-1.5">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label={`Previous ${project.title} screen`}
            className={cn("grid h-9 w-9 place-items-center rounded-full text-white/80 hover:bg-white/10 hover:text-white", focusRing)}
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          </button>
          <span aria-live="polite" className="min-w-[6.5rem] text-center text-sm font-medium tabular-nums text-white/85">
            Screen {shown + 1} of {shots.length}
          </span>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label={`Next ${project.title} screen`}
            className={cn("grid h-9 w-9 place-items-center rounded-full text-white/80 hover:bg-white/10 hover:text-white", focusRing)}
          >
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
};
