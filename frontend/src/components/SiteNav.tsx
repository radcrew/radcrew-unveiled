import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu } from "lucide-react";
import { BrandMark } from "@components/BrandMark";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@components/ui/sheet";
import { placeholderRoles } from "@components/home/placeholder-content";
import { announceOverlayOpened, useCloseOnOtherOverlayOpen } from "@/lib/overlay-events";
import { scrollSectionIntoView } from "@/lib/scroll-to-section";
import { cn } from "@/lib/utils";

type NavLinkSpec = { label: string; section?: string; to?: string };

/** Section ids must exist on `Landing`; `to` links are routes of their own. */
const navLinks: NavLinkSpec[] = [
  { label: "Services", section: "services" },
  { label: "Work", section: "work" },
  { label: "Company", section: "company" },
  { label: "Careers", to: "/careers" },
  { label: "Insights", section: "insights" },
];

type SiteNavProps = {
  /** Slides the bar out of view while reading down the page. */
  isHidden?: boolean;
  activeSection?: string;
};

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-transparent";

/**
 * On the home page a section link scrolls in place, so the hash never changes
 * and clicking the same link twice still works. From any other route it is a
 * plain link to `/#section`, which `PageTransitionLayout` scrolls to on arrival.
 */
const useSectionLink = () => {
  const { pathname } = useLocation();
  return (section: string, after?: () => void) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (pathname === "/") {
      event.preventDefault();
      scrollSectionIntoView(section);
    }
    after?.();
  };
};

export const SiteNav = ({ isHidden = false, activeSection = "" }: SiteNavProps) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigatingRef = useRef(false);
  const { pathname } = useLocation();
  const onSectionClick = useSectionLink();

  useCloseOnOtherOverlayOpen("nav", () => setMobileOpen(false));

  // Clear over the hero, then a solid blurred bar once the page moves under it.
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 12);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const handleMobileOpenChange = (next: boolean) => {
    setMobileOpen(next);
    if (next) announceOverlayOpened("nav");
  };

  const closeForNavigation = () => {
    navigatingRef.current = true;
    setMobileOpen(false);
  };

  const isActive = (link: NavLinkSpec) =>
    link.section ? pathname === "/" && activeSection === link.section : !!link.to && pathname.startsWith(link.to);

  const linkClassName = (link: NavLinkSpec) =>
    cn(
      "relative py-2.5 transition-colors",
      focusRing,
      isActive(link) ? "text-primary-on-dark" : "text-white/85 hover:text-white",
    );

  const renderLink = (link: NavLinkSpec, mobile = false) => {
    const after = mobile ? closeForNavigation : undefined;
    const content = (
      <>
        {link.label}
        {link.to === "/careers" && (
          <span className="ml-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white/15 px-1.5 text-xs font-medium">
            {placeholderRoles.length}
          </span>
        )}
      </>
    );
    const className = mobile
      ? cn("flex items-center text-2xl font-medium tracking-tight", focusRing)
      : linkClassName(link);

    if (link.to) {
      return (
        <Link key={link.label} to={link.to} className={className} onClick={after}>
          {content}
        </Link>
      );
    }
    return (
      <Link
        key={link.label}
        to={`/#${link.section}`}
        className={className}
        onClick={onSectionClick(link.section!, after)}
        aria-current={isActive(link) ? "location" : undefined}
      >
        {content}
      </Link>
    );
  };

  return (
    <nav
      aria-label="Main"
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[transform,background-color,border-color] duration-500 focus-within:translate-y-0",
        scrolled || mobileOpen
          ? "border-white/10 bg-background/80 backdrop-blur-xl backdrop-saturate-150"
          : "border-transparent",
        isHidden && !mobileOpen ? "-translate-y-full" : "translate-y-0",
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

          <div className="hidden items-center gap-9 text-[0.9375rem] font-medium lg:flex">{navLinks.map((link) => renderLink(link))}</div>

          <div className="flex items-center gap-3">
            <Link
              to="/#contact"
              onClick={onSectionClick("contact")}
              className={cn(
                "hidden min-h-12 items-center gap-2.5 rounded-full border border-white/30 px-6 text-[0.9375rem] font-semibold transition-colors sm:inline-flex",
                "hover:border-white/60 hover:bg-white/[0.06]",
                focusRing,
              )}
              data-testid="nav-contact"
            >
              Book a free call
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>

            <Sheet open={mobileOpen} onOpenChange={handleMobileOpenChange}>
              <SheetTrigger asChild>
                <button
                  type="button"
                  className={cn("rounded-full p-2.5 lg:hidden", focusRing)}
                  aria-label="Open menu"
                  data-testid="nav-mobile-trigger"
                >
                  <Menu className="h-6 w-6" />
                </button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-4/5 border-border bg-background sm:max-w-sm"
                onCloseAutoFocus={(event) => {
                  if (navigatingRef.current) {
                    event.preventDefault();
                    navigatingRef.current = false;
                  }
                }}
              >
                <SheetTitle className="text-left text-sm font-medium text-muted-foreground">Menu</SheetTitle>
                <SheetDescription className="sr-only">Site navigation</SheetDescription>
                <div className="mt-10 flex flex-col gap-6">
                  {navLinks.map((link) => renderLink(link, true))}
                  <Link
                    to="/#contact"
                    onClick={onSectionClick("contact", closeForNavigation)}
                    className={cn(
                      "btn-primary mt-4",
                      focusRing,
                    )}
                    data-testid="nav-mobile-contact"
                  >
                    Book a free call
                    <ArrowUpRight aria-hidden="true" className="h-5 w-5" />
                  </Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
};
