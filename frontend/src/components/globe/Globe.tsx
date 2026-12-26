import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * A realistic night-side Earth for the dark careers panels, with pulses of work
 * crossing between continents (see `globe-scene.ts`). Decorative, so it is
 * hidden from assistive tech.
 *
 * three.js and the Earth textures are only fetched once the globe is about a
 * screen away from the viewport. Without WebGL the panel simply has no globe.
 */
export const Globe = ({ className }: { className?: string }) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const host = hostRef.current;
    if (!host || typeof IntersectionObserver === "undefined") return;

    let cancelled = false;
    let teardown: (() => void) | undefined;

    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        import("./globe-scene")
          .then(({ mountGlobe }) => {
            if (!cancelled) teardown = mountGlobe(host, { reducedMotion: !!reduced });
          })
          .catch(() => {
            // No WebGL, or the chunk failed to load: the panel reads fine without it.
          });
      },
      { rootMargin: "800px 0px" },
    );
    near.observe(host);

    return () => {
      cancelled = true;
      near.disconnect();
      teardown?.();
    };
  }, [reduced]);

  return <div ref={hostRef} aria-hidden="true" className={cn("relative aspect-square w-full", className)} />;
};
