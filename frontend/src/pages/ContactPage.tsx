import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@components/PageHeader";
import { ContactSection } from "@components/home/sections/ContactSection";
import { contactRoutes, type ContactRoute } from "@/content/contact";

const cardClassName =
  "group flex h-full flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-7 transition-colors hover:border-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-on-dark";

const RouteCard = ({ route }: { route: ContactRoute }) => {
  const body = (
    <>
      <h2 className="text-xl font-medium text-white">{route.title}</h2>
      <p className="flex-1 leading-relaxed text-white/70">{route.detail}</p>
      <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary-on-dark group-hover:text-white">
        {route.action}
        <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
      </span>
    </>
  );
  return "to" in route ? (
    <Link to={route.to} className={cardClassName}>
      {body}
    </Link>
  ) : (
    <a href={route.href} className={cardClassName} {...(route.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {body}
    </a>
  );
};

/** Every way to reach RadCrew, then the message form; every "Book a free call" link leads here. */
export const ContactPage = () => (
  <main className="min-h-[100dvh] bg-background">
    <PageHeader
      eyebrow="Contact"
      title={
        <>
          Talk to the engineer <span className="accent-serif">who would lead it.</span>
        </>
      }
      lede="No sales team in between. Pick whichever way suits you, and we typically start within two weeks of signing."
    >
      <ul className="grid gap-4 pt-4 md:grid-cols-3">
        {contactRoutes.map((route) => (
          <li key={route.title}>
            <RouteCard route={route} />
          </li>
        ))}
      </ul>
    </PageHeader>
    <ContactSection />
  </main>
);
