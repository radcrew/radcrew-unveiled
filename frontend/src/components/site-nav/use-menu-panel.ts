import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { useLocation } from "react-router-dom";

/** How long the pointer can be off the nav before its open panel closes. */
const LEAVE_DELAY_MS = 160;

/**
 * Which nav panel is open, if any. A mouse opens a panel by hovering and closes
 * it by leaving the nav; a click, a tap or Enter toggles it. Escape, a press
 * outside the nav and any navigation close it.
 */
export const useMenuPanel = (navRef: RefObject<HTMLElement>) => {
  const [openLabel, setOpenLabel] = useState<string | null>(null);
  const leaveTimer = useRef<number>();
  const { pathname } = useLocation();

  const cancelLeave = useCallback(() => window.clearTimeout(leaveTimer.current), []);

  const open = useCallback(
    (label: string) => {
      cancelLeave();
      setOpenLabel(label);
    },
    [cancelLeave],
  );

  const close = useCallback(() => {
    cancelLeave();
    setOpenLabel(null);
  }, [cancelLeave]);

  const closeSoon = useCallback(() => {
    cancelLeave();
    leaveTimer.current = window.setTimeout(() => setOpenLabel(null), LEAVE_DELAY_MS);
  }, [cancelLeave]);

  const toggle = useCallback(
    (label: string) => {
      cancelLeave();
      setOpenLabel((current) => (current === label ? null : label));
    },
    [cancelLeave],
  );

  useEffect(() => close, [pathname, close]);

  useEffect(() => {
    if (!openLabel) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) close();
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [openLabel, navRef, close]);

  useEffect(() => cancelLeave, [cancelLeave]);

  return { openLabel, open, close, closeSoon, cancelLeave, toggle };
};
