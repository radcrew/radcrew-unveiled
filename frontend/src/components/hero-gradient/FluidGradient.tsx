import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * The hero's animated gradient (see `fluid-gradient-scene.ts`). Decorative, so
 * it is hidden from assistive tech.
 *
 * A CSS gradient in the same colours sits underneath and is what visitors see
 * before the shader's first frame, and for good when WebGL is unavailable. The
 * canvas fades in over it so the swap is not visible.
 */
export const FluidGradient = ({ className }: { className?: string }) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let cancelled = false;
    let teardown: (() => void) | undefined;

    import("./fluid-gradient-scene")
      .then(({ mountFluidGradient }) => {
        if (cancelled) return;
        teardown = mountFluidGradient(host, { reducedMotion: !!reduced, onFirstFrame: () => setReady(true) });
      })
      .catch(() => {
        // No WebGL, or the chunk failed to load: the CSS gradient stays.
      });

    return () => {
      cancelled = true;
      teardown?.();
    };
  }, [reduced]);

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        "bg-[radial-gradient(60%_80%_at_78%_30%,rgb(92_120_255/0.45),transparent_70%),radial-gradient(45%_60%_at_95%_85%,rgb(140_92_242/0.3),transparent_70%),radial-gradient(70%_70%_at_40%_100%,rgb(15_23_56/0.9),transparent_75%)]",
        className,
      )}
    >
      <div
        ref={hostRef}
        className={cn("absolute inset-0 transition-opacity duration-1000", ready ? "opacity-100" : "opacity-0")}
      />
    </div>
  );
};
