import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Menu } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@components/ui/accordion";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@components/ui/sheet";
import { primaryCta, primaryNav } from "@/content/site-map";
import { announceOverlayOpened, useCloseOnOtherOverlayOpen } from "@/lib/overlay-events";
import { cn } from "@/lib/utils";
import { focusRing } from "./styles";

/** The nav below the `lg` breakpoint: a sheet with one collapsible group per menu. */
export const MobileMenu = ({ onOpenChange }: { onOpenChange: (open: boolean) => void }) => {
  const [open, setOpen] = useState(false);
  // A link closes the sheet by navigating; focus then belongs to the new page, not the trigger.
  const navigatingRef = useRef(false);

  const changeOpen = (next: boolean) => {
    setOpen(next);
    onOpenChange(next);
    if (next) announceOverlayOpened("nav");
  };

  useCloseOnOtherOverlayOpen("nav", () => changeOpen(false));

  const closeForNavigation = () => {
    navigatingRef.current = true;
    changeOpen(false);
  };

  return (
    <Sheet open={open} onOpenChange={changeOpen}>
      <SheetTrigger asChild>
        <button type="button" className={cn("rounded-full p-2.5 lg:hidden", focusRing)} aria-label="Open menu" data-testid="nav-mobile-trigger">
          <Menu className="h-6 w-6" />
        </button>
      </SheetTrigger>
      <SheetContent
        side="right"
        // The bottom padding lets the call to action scroll clear of the chat launcher.
        className="w-[88%] overflow-y-auto border-border bg-background pb-28 sm:max-w-sm"
        onCloseAutoFocus={(event) => {
          if (navigatingRef.current) {
            event.preventDefault();
            navigatingRef.current = false;
          }
        }}
      >
        <SheetTitle className="text-left text-sm font-medium text-muted-foreground">Menu</SheetTitle>
        <SheetDescription className="sr-only">Site navigation</SheetDescription>
        <Accordion type="single" collapsible className="mt-8 text-white">
          {primaryNav.map((entry) =>
            entry.columns ? (
              <AccordionItem key={entry.label} value={entry.label} className="border-white/10">
                <AccordionTrigger className="text-2xl font-medium tracking-tight hover:no-underline">{entry.label}</AccordionTrigger>
                <AccordionContent className="flex flex-col gap-5">
                  {entry.columns.map((column) => (
                    <div key={column.title} className="flex flex-col gap-1">
                      <p className="pb-1 text-xs font-medium uppercase tracking-[0.14em] text-white/50">{column.title}</p>
                      {column.links.map((link) => (
                        <Link key={link.to} to={link.to} onClick={closeForNavigation} className={cn("py-1.5 text-base text-white/85", focusRing)}>
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  ))}
                  {entry.overview && (
                    <Link to={entry.to} onClick={closeForNavigation} className={cn("text-base font-semibold text-primary-on-dark", focusRing)}>
                      {entry.overview}
                    </Link>
                  )}
                </AccordionContent>
              </AccordionItem>
            ) : (
              <Link
                key={entry.label}
                to={entry.to}
                onClick={closeForNavigation}
                className={cn("flex border-b border-white/10 py-4 text-2xl font-medium tracking-tight", focusRing)}
              >
                {entry.label}
              </Link>
            ),
          )}
        </Accordion>
        <Link to={primaryCta.to} onClick={closeForNavigation} className={cn("btn-primary mt-8", focusRing)} data-testid="nav-mobile-contact">
          {primaryCta.label}
          <ArrowUpRight aria-hidden="true" className="h-5 w-5" />
        </Link>
      </SheetContent>
    </Sheet>
  );
};
