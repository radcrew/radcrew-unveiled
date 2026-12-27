import { Link } from "react-router-dom";
import { PageHeader } from "@components/PageHeader";
import { Estimator } from "@components/estimator/Estimator";
import { paths } from "@/content/site-map";

/** The project estimator: a few questions that become a brief an engineer replies to. */
export const EstimatePage = () => (
  <main className="min-h-[100dvh] bg-background">
    <PageHeader
      eyebrow="Get an estimate"
      title={
        <>
          Tell us what you are <span className="accent-serif">building.</span>
        </>
      }
      lede={
        <>
          Five short questions, about two minutes. You get a scoped estimate from the engineer who would lead the work, not
          an automatic number. Prefer to write it yourself?{" "}
          <Link to={paths.contact} className="text-white underline underline-offset-4">
            Contact us instead
          </Link>
          .
        </>
      }
    />
    <div className="container-site py-16">
      <Estimator />
    </div>
  </main>
);
