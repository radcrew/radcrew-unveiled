import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { CtaBand } from "@components/CtaBand";
import { PageHeader } from "@components/PageHeader";
import { Reveal } from "@components/motion/Reveal";
import { serviceGroups } from "@/content/services";
import { paths } from "@/content/site-map";

const cardLink =
  "group flex h-full flex-col gap-5 rounded-2xl border border-white/10 bg-white/[0.02] p-7 transition-colors hover:border-white/25 hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-on-dark";

export const ServicesIndex = () => (
  <main className="min-h-[100dvh] bg-background">
    <PageHeader
      eyebrow="Services"
      title={
        <>
          One senior team for <span className="accent-serif">every layer.</span>
        </>
      }
      lede="We build new products, and we rescue and advise on the ones that already exist."
    />
    {serviceGroups.map((group) => (
      <section key={group.label} aria-labelledby={`group-${group.label}`} className="container-site flex flex-col gap-8 pt-16">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <h2 id={`group-${group.label}`} className="text-sm font-medium uppercase tracking-[0.14em] text-white/60">
            {group.label}
          </h2>
          <p className="text-muted-foreground">{group.intro}</p>
        </div>
        <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {group.services.map((service, index) => (
            <li key={service.slug}>
              <Reveal delay={index * 0.06} className="h-full">
              <Link to={paths.service(service.slug)} className={cardLink}>
                <h3 className="text-2xl font-medium leading-tight tracking-[-0.03em] text-white transition-colors group-hover:text-primary-on-dark">
                  {service.title}
                </h3>
                <p className="flex-1 leading-relaxed text-white/70">{service.description}</p>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary-on-dark">
                  More about this service
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
    ))}
    <CtaBand />
  </main>
);
