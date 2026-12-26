/**
 * Feeds the pointer position to every `.spotlight` card (see index.css) through
 * one document listener, so a card opts in with a class name and no handler.
 */
export const installSpotlight = () => {
  if (typeof window === "undefined" || !window.matchMedia("(hover: hover)").matches) return;

  document.addEventListener(
    "pointermove",
    (event) => {
      const card = (event.target as Element | null)?.closest?.<HTMLElement>(".spotlight");
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty("--spot-x", `${event.clientX - box.left}px`);
      card.style.setProperty("--spot-y", `${event.clientY - box.top}px`);
    },
    { passive: true },
  );
};
