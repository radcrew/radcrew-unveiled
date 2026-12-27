import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { StackSceneHandle } from "./stack-scene";

type StackSceneProps = {
  /** Index into `stackLayers` of the lifted plate, or null for none. */
  active: number | null;
  onSelect: (index: number | null) => void;
  className?: string;
};

/** Feathers the canvas edges, so the light under the stack never ends in a hard line. */
const edgeFade: CSSProperties = {
  maskImage:
    "linear-gradient(to right, transparent, #000 10%, #000 92%, transparent), linear-gradient(to bottom, transparent, #000 6%, #000 88%, transparent)",
  maskComposite: "intersect",
  WebkitMaskImage:
    "linear-gradient(to right, transparent, #000 10%, #000 92%, transparent), linear-gradient(to bottom, transparent, #000 6%, #000 88%, transparent)",
  WebkitMaskComposite: "source-in",
};

/**
 * The hero's exploded stack (see `stack-scene.ts`). three.js is imported on
 * mount, so it stays out of the main bundle, and the canvas fades in once it has
 * drawn. Without WebGL the frame stays empty and the hero reads fine without it.
 * Decorative for assistive tech: the hero's layer buttons carry the same choice.
 */
export const StackScene = ({ active, onSelect, className }: StackSceneProps) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<StackSceneHandle | null>(null);
  const activeRef = useRef(active);
  const onSelectRef = useRef(onSelect);
  const [ready, setReady] = useState(false);
  const reduced = useReducedMotion();

  activeRef.current = active;
  onSelectRef.current = onSelect;

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let cancelled = false;

    import("./stack-scene")
      .then(({ mountStackScene }) => {
        if (cancelled) return;
        const handle = mountStackScene(host, {
          reducedMotion: !!reduced,
          onFirstFrame: () => setReady(true),
          onSelect: (index) => onSelectRef.current(index),
        });
        handle.setActive(activeRef.current);
        handleRef.current = handle;
      })
      .catch(() => {
        // No WebGL, or the chunk failed to load.
      });

    return () => {
      cancelled = true;
      handleRef.current?.destroy();
      handleRef.current = null;
      setReady(false);
    };
  }, [reduced]);

  useEffect(() => {
    handleRef.current?.setActive(active);
  }, [active]);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className={cn("transition-opacity duration-1000", ready ? "opacity-100" : "opacity-0", className)}
      style={edgeFade}
    />
  );
};
