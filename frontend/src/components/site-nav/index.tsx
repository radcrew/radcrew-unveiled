import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { BrandMark } from "@components/BrandMark";
import { primaryCta, primaryNav, type NavEntry } from "@/content/site-map";
import { EASE_OUT } from "@/lib/easing";
import { cn } from "@/lib/utils";
import { MenuPanel } from "./MenuPanel";
import { MobileMenu } from "./MobileMenu";
import { focusRing } from "./styles";
import { useMenuPanel } from "./use-menu-panel";

type SiteNavProps = {
  /** Slides the bar out of view while reading down the page. */
  isHidden?: boolean;
};

/** Every page a nav item leads to, so the item stays lit on all of them. */
const entryPaths = (entry: NavEntry) => [entry.to, ...(entry.columns ?? []).flatMap((column) => column.links.map((link) => link.to))];

const isUnder = (pathname: string, to: string) => pathname === to || pathname.startsWith(`${to}/`);

export const SiteNav = ({ isHidden = false }: SiteNavProps) => {
  const navRef = useRef<HTMLElement>(null);
  const triggerRefs = useRef(new Map<string, HTMLButtonElement>());
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const reduced = useReducedMotion();
  const baseId = useId();
  const menu = useMenuPanel(navRef);
  const openEntry = primaryNav.find((entry) => entry.label === menu.openLabel);

  // Clear over the hero, then a solid blurred bar once the page moves under it.
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 12);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== "Escape" || !menu.openLabel) return;
    triggerRefs.current.get(menu.openLabel)?.focus();
    menu.close();
  };

  const itemClassName = (entry: NavEntry) =>
    cn(
      "inline-flex items-center gap-1.5 rounded-full py-2.5 transition-colors",
      focusRing,
      menu.openLabel === entry.label || entryPaths(entry).some((to) => to !== "/" && isUnder(pathname, to))
        ? "text-primary-on-dark"
        : "text-white/85 hover:text-white",
    );

  const solid = scrolled || mobileOpen || openEntry !== undefined;

  return (
    <nav
      ref={navRef}
      aria-label="Main"
      onKeyDown={onKeyDown}
      onPointerLeave={(event) => event.pointerType === "mouse" && menu.closeSoon()}
      onPointerEnter={menu.cancelLeave}
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[transform,background-color,border-color] duration-500 focus-within:translate-y-0",
        solid ? "border-white/10 bg-background/90 backdrop-blur-xl backdrop-saturate-150" : "border-transparent",
        isHidden && !mobileOpen && !openEntry ? "-translate-y-full" : "translate-y-0",
      )}
    >
      <div className="container-site">
        <div className="flex h-[76px] items-center justify-between gap-6 text-white">
          <Link
            to="/"
            className={cn("flex min-h-11 items-center gap-2.5 rounded-full pr-2 font-display text-[1.3rem] font-semibold tracking-[-0.03em]", focusRing)}
            data-testid="nav-logo"
          >
            <BrandMark />
            RadCrew
          </Link>

          <ul className="hidden items-center gap-8 text-[0.9375rem] font-medium lg:flex">
            {primaryNav.map((entry) => {
              if (!entry.columns) {
                return (
                  <li key={entry.label}>
                    <Link to={entry.to} className={itemClassName(entry)} onPointerEnter={menu.close}>
                      {entry.label}
                    </Link>
                  </li>
                );
              }
              const isOpen = menu.openLabel === entry.label;
              return (
                <li key={entry.label}>
                  <button
                    ref={(node) => {
                      if (node) triggerRefs.current.set(entry.label, node);
                    }}
                    type="button"
                    id={`${baseId}-${entry.label}-trigger`}
                    aria-expanded={isOpen}
                    aria-controls={`${baseId}-${entry.label}-panel`}
                    // A mouse has already opened the panel by hovering, so its click must not toggle it shut;
                    // leaving the nav closes it. Keyboard and touch toggle.
                    onClick={(event) =>
                      (event.nativeEvent as PointerEvent).pointerType === "mouse" ? menu.open(entry.label) : menu.toggle(entry.label)
                    }
                    onPointerEnter={(event) => event.pointerType === "mouse" && menu.open(entry.label)}
                    className={itemClassName(entry)}
                  >
                    {entry.label}
                    <ChevronDown aria-hidden="true" className={cn("h-4 w-4 transition-transform duration-300", isOpen && "rotate-180")} />
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3">
            <Link
              to={primaryCta.to}
              className={cn(
                "hidden min-h-12 items-center gap-2.5 rounded-full border border-white/30 px-6 text-[0.9375rem] font-semibold transition-colors sm:inline-flex",
                "hover:border-white/60 hover:bg-white/[0.06]",
                focusRing,
              )}
              data-testid="nav-contact"
            >
              {primaryCta.label}
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <MobileMenu onOpenChange={setMobileOpen} />
          </div>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {openEntry && (
          <motion.div
            key={openEntry.label}
            initial={reduced ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            className="hidden text-white lg:block"
          >
            <MenuPanel
              entry={openEntry}
              id={`${baseId}-${openEntry.label}-panel`}
              labelledBy={`${baseId}-${openEntry.label}-trigger`}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
