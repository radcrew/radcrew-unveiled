import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { primaryCta, type NavEntry } from "@/content/site-map";
import { cn } from "@/lib/utils";
import { focusRing } from "./styles";

type MenuPanelProps = { entry: NavEntry; id: string; labelledBy: string };

/**
 * The panel under the bar for one nav item: its link columns, a link to its
 * overview page, and the call to action. Links close it by navigating.
 */
export const MenuPanel = ({ entry, id, labelledBy }: MenuPanelProps) => (
  <div id={id} role="region" aria-labelledby={labelledBy} className="border-t border-white/10">
    <div className="container-site grid gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="flex min-w-0 flex-col gap-8">
        <div className="grid auto-cols-[minmax(0,300px)] grid-flow-col gap-x-14">
          {entry.columns?.map((column) => (
            <div key={column.title} className="flex min-w-0 flex-col gap-3">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-white/50">{column.title}</p>
              <ul className="flex flex-col gap-1">
                {column.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className={cn("group -mx-3 flex flex-col rounded-xl px-3 py-2.5 transition-colors hover:bg-white/[0.06]", focusRing)}
                    >
                      <span className="font-medium text-white transition-colors group-hover:text-primary-on-dark">{link.label}</span>
                      {link.description && <span className="text-sm text-white/55">{link.description}</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {entry.overview && (
          <Link
            to={entry.to}
            className={cn("inline-flex items-center gap-2 self-start text-sm font-semibold text-white hover:text-primary-on-dark", focusRing)}
          >
            {entry.overview}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        )}
      </div>

      <Link
        to={primaryCta.to}
        className={cn(
          "group relative isolate hidden flex-col justify-between gap-8 overflow-hidden rounded-2xl border border-white/10 p-6 lg:flex",
          focusRing,
        )}
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(90% 80% at 80% 10%, rgb(74 99 255 / 0.32) 0%, rgb(74 99 255 / 0) 70%), hsl(var(--card))",
          }}
        />
        <span className="text-lg font-medium leading-snug text-white">{primaryCta.pitch}</span>
        <span className="inline-flex items-center gap-2 font-semibold text-white">
          {primaryCta.label}
          <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </Link>
    </div>
  </div>
);
