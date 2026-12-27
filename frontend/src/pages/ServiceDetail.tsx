import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { CtaBand } from "@components/CtaBand";
import { PageHeader } from "@components/PageHeader";
import { services } from "@/content/services";
import { paths } from "@/content/site-map";
import { NotFound } from "./NotFound";

/** One service: what it is, what it covers, and the other services in its group. */
export const ServiceDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = services.find((s) => s.slug === slug);
  if (!service) return <NotFound />;

  const siblings = services.filter((s) => s.group === service.group && s.slug !== service.slug);

  return (
    <main className="min-h-[100dvh] bg-background">
      <PageHeader
        eyebrow={
          <>
            <Link to={paths.services} className="inline-flex items-center gap-2 hover:text-white">
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              Services
            </Link>
            <span aria-hidden="true">/</span>
            <span>{service.group}</span>
          </>
        }
        title={service.title}
        lede={service.description}
      />

      <section aria-labelledby="covers-heading" className="container-site grid gap-10 py-20 lg:grid-cols-[260px_minmax(0,1fr)]">
        <h2 id="covers-heading" className="eyebrow self-start pt-1">
          What it covers
        </h2>
        <ul className="grid gap-4 sm:grid-cols-3">
          {service.capabilities.map((capability) => (
            <li key={capability} className="glass-dark flex items-center gap-3 rounded-xl px-5 py-4 text-white/90">
              <Check aria-hidden="true" className="h-4 w-4 shrink-0 text-primary-on-dark" />
              {capability}
            </li>
          ))}
        </ul>
      </section>

      {siblings.length > 0 && (
        <section aria-labelledby="related-heading" className="container-site grid gap-10 border-t border-border py-20 lg:grid-cols-[260px_minmax(0,1fr)]">
          <h2 id="related-heading" className="eyebrow self-start pt-1">
            Also in {service.group.toLowerCase()}
          </h2>
          <ul className="border-b border-border">
            {siblings.map((sibling) => (
              <li key={sibling.slug} className="border-t border-border">
                <Link
                  to={paths.service(sibling.slug)}
                  className="group flex items-center justify-between gap-6 py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-on-dark"
                >
                  <span className="text-2xl font-medium tracking-[-0.03em] text-white transition-colors group-hover:text-primary-on-dark">
                    {sibling.title}
                  </span>
                  <span className="hidden text-white/55 md:block">{sibling.summary}</span>
                  <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0 text-white/60 transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <CtaBand />
    </main>
  );
};
