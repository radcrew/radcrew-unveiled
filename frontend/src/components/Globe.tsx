import { useEffect, useRef } from "react";
import createGlobe, { type Arc, type Globe as GlobeInstance } from "cobe";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type LatLng = [number, number];

/**
 * Pulses travel along these routes. They are decorative, chosen to spread
 * across the visible face of the globe, and are not office or client locations.
 */
const ROUTES: [LatLng, LatLng][] = [
  [[51.51, -0.13], [40.71, -74.01]],
  [[52.52, 13.4], [1.35, 103.82]],
  [[38.72, -9.14], [-23.55, -46.63]],
  [[43.65, -79.38], [52.37, 4.9]],
  [[25.2, 55.27], [12.97, 77.59]],
  [[37.77, -122.42], [35.68, 139.69]],
];

const STILL_ARCS: Arc[] = ROUTES.map(([from, to]) => ({ from, to }));

/** Starts with the Atlantic facing the viewer, so Europe and the Americas are both in view. */
const START_PHI = 4.3;
const SPIN_PER_FRAME = 0.0022;
const PULSE_MS = 5600;

const look = {
  theta: 0.26,
  dark: 1,
  diffuse: 1.3,
  mapSamples: 18000,
  mapBrightness: 5.5,
  baseColor: [0.32, 0.37, 0.52] as [number, number, number],
  markerColor: [0.54, 0.64, 1] as [number, number, number],
  glowColor: [0.16, 0.22, 0.48] as [number, number, number],
  arcColor: [0.54, 0.64, 1] as [number, number, number],
  arcWidth: 0.6,
  arcHeight: 0.2,
  markers: [],
};

/** Each pulse is a short segment that slides along its route, then rests off the arc before the next lap. */
const pulsesAt = (elapsed: number): Arc[] =>
  ROUTES.map(([from, to], index) => {
    const head = ((elapsed / PULSE_MS + index / ROUTES.length) % 1) * 1.6;
    return { from, to, progress: [Math.min(1, Math.max(0, head - 0.45)), Math.min(1, head)] };
  });

/**
 * A slowly turning dotted globe for the dark careers panels: the team is fully
 * remote. Decorative, so it is hidden from assistive tech. The animation pauses
 * while the globe is off screen and does not run at all under reduced motion.
 */
export const Globe = ({ className }: { className?: string }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const startedAt = performance.now();
    let size = canvas.offsetWidth;
    let phi = START_PHI;
    let frame = 0;
    let visible = false;

    // cobe sizes the canvas itself (width times devicePixelRatio), and without
    // WebGL it returns a no-op instance rather than throwing.
    const globe: GlobeInstance = createGlobe(canvas, {
      ...look,
      devicePixelRatio: dpr,
      width: size,
      height: size,
      phi,
      arcs: reduced ? STILL_ARCS : [],
    });
    canvas.style.opacity = "1";

    const loop = (now: number) => {
      phi += SPIN_PER_FRAME;
      globe.update({ phi, arcs: pulsesAt(now - startedAt) });
      frame = visible ? requestAnimationFrame(loop) : 0;
    };

    const resize =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(() => {
            const next = canvas.offsetWidth;
            if (!next || next === size) return;
            size = next;
            globe.update({ width: size, height: size });
          });
    resize?.observe(canvas);

    const watch =
      reduced || typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            if (visible && !frame) frame = requestAnimationFrame(loop);
          });
    watch?.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      resize?.disconnect();
      watch?.disconnect();
      globe.destroy();
    };
  }, [reduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn("aspect-square w-full opacity-0 transition-opacity duration-1000", className)}
    />
  );
};
