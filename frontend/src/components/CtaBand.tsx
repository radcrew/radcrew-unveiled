import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { primaryCta } from "@/content/site-map";

/** The closing call to action of an inner page. */
export const CtaBand = ({ title = "Have a product to build?" }: { title?: string }) => (
  <section aria-label="Contact" className="container-site py-24">
    <div className="relative isolate flex flex-wrap items-end justify-between gap-8 overflow-hidden rounded-[28px] border border-white/10 p-8 md:p-12">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(70% 90% at 85% 0%, rgb(74 99 255 / 0.3) 0%, rgb(74 99 255 / 0) 70%), hsl(var(--card))",
        }}
      />
      <div className="flex max-w-[34ch] flex-col gap-4">
        <h2 className="text-[clamp(2rem,3.6vw,3.25rem)] font-medium leading-[1.04] tracking-[-0.04em] text-white">{title}</h2>
        <p className="text-lg text-muted-foreground">{primaryCta.pitch}</p>
      </div>
      <Link to={primaryCta.to} className="btn-primary">
        {primaryCta.label}
        <ArrowUpRight aria-hidden="true" className="h-5 w-5" />
      </Link>
    </div>
  </section>
);
