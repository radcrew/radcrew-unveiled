import { Suspense, useEffect, useLayoutEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { SiteNav } from "@components/site-nav";
import { SiteFooter } from "@components/SiteFooter";
import { scrollBehaviorForViewport, scrollSectionIntoView } from "@/lib/scroll-to-section";

export function PageTransitionLayout() {
  const { pathname, hash } = useLocation();

  // A hash on any route (`/#work`, `/careers#roles`) scrolls to that section once
  // the page has rendered; without one, a route change starts at the top. Pages
  // other than home load on demand, so the section may not exist for a moment:
  // keep trying for a few seconds instead of giving up after the first frame.
  useLayoutEffect(() => {
    const id = hash.replace(/^#/, "");
    if (!id) return;
    const giveUpAt = performance.now() + 3000;
    let frame = 0;
    const attempt = () => {
      if (scrollSectionIntoView(id) || performance.now() > giveUpAt) return;
      frame = requestAnimationFrame(attempt);
    };
    frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(attempt);
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);

  useEffect(() => {
    if (hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: scrollBehaviorForViewport() });
  }, [pathname, hash]);

  return (
    <>
      {/* Index renders its own nav and footer (`Landing`), since its bar hides on scroll and tracks the section in view. */}
      {pathname !== "/" ? <SiteNav /> : null}
      {/*
        No `fill-mode-both`. It holds the enter keyframe's final state on the
        element forever, and that keyframe always sets a transform, even for a
        pure fade. An element with any transform other than `none` becomes the
        containing block for its `position: fixed` descendants, so `Landing`'s
        nav was positioned against this div rather than the viewport and scrolled
        away with the page despite computing as fixed. Without the fill mode the
        transform is present only while the 300ms animation runs, which happens
        at the top of the page where it cannot be seen.
      */}
      <div
        key={pathname}
        className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-300"
      >
        {/* Holds the page's height while an on-demand page loads, so the footer does not jump up. */}
        <Suspense fallback={<div className="min-h-[100dvh]" />}>
          <Outlet />
        </Suspense>
      </div>
      {pathname !== "/" ? <SiteFooter /> : null}
    </>
  );
}
