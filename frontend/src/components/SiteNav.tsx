import { useRef, useState, type MouseEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu } from "lucide-react";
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
  /** `dark` over the hero, `light` everywhere else. */
  tone: "dark" | "light";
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

export const SiteNav = ({ tone, isHidden = false, activeSection = "" }: SiteNavProps) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigatingRef = useRef(false);
  const { pathname } = useLocation();
  const onSectionClick = useSectionLink();
  const dark = tone === "dark";

  useCloseOnOtherOverlayOpen("nav", () => setMobileOpen(false));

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
      isActive(link)
        ? dark
          ? "text-white"
          : "text-foreground"
        : dark
          ? "text-white/75 hover:text-white"
          : "text-muted-foreground hover:text-foreground",
    );

  const renderLink = (link: NavLinkSpec, mobile = false) => {
    const after = mobile ? closeForNavigation : undefined;
    const content = (
      <>
        {link.label}
        {link.to === "/careers" && (
          <span
            className={cn(
              "ml-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-xs font-medium",
              dark && !mobile ? "bg-white/15" : "bg-muted text-foreground",
            )}
          >
            {placeholderRoles.length}
          </span>
        )}
        {!mobile && isActive(link) && (
          <span
            aria-hidden="true"
            className={cn("absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full", dark ? "bg-primary-on-dark" : "bg-primary")}
          />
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
        "fixed inset-x-0 top-4 z-50 transition-transform duration-500 focus-within:translate-y-0",
        isHidden && !mobileOpen ? "-translate-y-[calc(100%+2rem)]" : "translate-y-0",
      )}
    >
      <div className="container-site">
        <div
          className={cn(
            "flex items-center justify-between gap-6 rounded-2xl py-2.5 pl-5 pr-2.5 transition-colors duration-500",
            dark ? "glass text-white" : "glass-light text-foreground",
          )}
        >
          <Link
            to="/"
            className={cn("flex min-h-11 items-center gap-2.5 text-[1.3rem] font-semibold tracking-[-0.03em]", focusRing)}
            data-testid="nav-logo"
          >
            <BrandMark accentClassName={dark ? "fill-primary-on-dark" : "fill-primary"} />
            RadCrew
          </Link>

          <div className="hidden items-center gap-8 text-[0.9375rem] lg:flex">{navLinks.map((link) => renderLink(link))}</div>

          <div className="flex items-center gap-3">
            <Link
              to="/#contact"
              onClick={onSectionClick("contact")}
              className={cn(
                "hidden min-h-11 items-center rounded-lg px-5 text-[0.9375rem] font-medium transition-colors sm:inline-flex",
                dark ? "bg-white text-foreground hover:bg-white/90" : "bg-foreground text-background hover:bg-foreground/90",
                focusRing,
              )}
              data-testid="nav-contact"
            >
              Start a project
            </Link>

            <Sheet open={mobileOpen} onOpenChange={handleMobileOpenChange}>
              <SheetTrigger asChild>
                <button
                  type="button"
                  className={cn("rounded-lg p-2.5 lg:hidden", focusRing)}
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
                      "mt-4 inline-flex min-h-12 items-center justify-center rounded-lg bg-foreground px-6 font-medium text-background",
                      focusRing,
                    )}
                    data-testid="nav-mobile-contact"
                  >
                    Start a project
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
