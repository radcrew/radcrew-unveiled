import { Link, useParams } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Share2 } from "lucide-react";
import { JobApplicationForm } from "@components/careers/JobApplicationForm";
import { placeholderRoles } from "@components/home/placeholder-content";
import { fadeIn } from "@components/home/motion";
import deepWork from "@/assets/site/deep-work.webp";
import { useToast } from "@/hooks/use-toast";
import { scrollSectionIntoView } from "@/lib/scroll-to-section";
import { NotFound } from "./NotFound";

const DetailList = ({ title, items }: { title: string; items: string[] }) => (
  <section className="flex flex-col gap-3.5">
    <h2 className="text-[1.625rem] font-medium tracking-[-0.02em]">{title}</h2>
    <ul className="flex list-disc flex-col gap-2.5 pl-5 text-foreground/80 marker:text-[#9BA0A8]">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  </section>
);

export const JobOpening = () => {
  const { slug } = useParams<{ slug: string }>();
  const reduced = useReducedMotion();
  const { toast } = useToast();
  const role = placeholderRoles.find((candidate) => candidate.slug === slug);

  if (!role) return <NotFound />;

  const otherRoles = placeholderRoles.filter((candidate) => candidate.slug !== role.slug).slice(0, 3);

  const shareRole = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast({ title: "Link copied.", description: "Paste it wherever you want to share this role." });
    } catch {
      toast({ title: "Copy this page's address to share the role.", description: window.location.href });
    }
  };

  return (
    <main>
      <section aria-labelledby="role-title" className="relative overflow-hidden bg-[#0A0B0D] text-white">
        <img src={deepWork} alt="" className="absolute inset-0 h-full w-full object-cover opacity-70" />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgb(10 11 13 / 0.9) 0%, rgb(10 11 13 / 0.62) 55%, rgb(10 11 13 / 0.42) 100%)",
          }}
        />
        <div className="container-site relative flex flex-col gap-7 pb-[72px] pt-[calc(var(--site-header-height)+3rem)]">
          <nav aria-label="Breadcrumb" className="text-sm text-white/75">
            <ol className="flex flex-wrap gap-2">
              <li>
                <Link to="/careers" className="hover:text-white">
                  Careers
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link to="/careers#roles" className="hover:text-white">
                  Open roles
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white">
                {role.title}
              </li>
            </ol>
          </nav>
          <motion.div
            variants={fadeIn}
            initial={reduced ? false : "hidden"}
            animate="visible"
            className="glass flex flex-wrap items-end justify-between gap-x-12 gap-y-7 rounded-[18px] p-6 md:p-10"
          >
            <div className="flex min-w-0 flex-[1_1_640px] flex-col gap-4">
              <p className="text-[0.9375rem] text-white/75">
                {role.team} · {role.type} · {role.location}
              </p>
              <h1 id="role-title" className="text-[clamp(2.5rem,4.4vw,4rem)] font-medium leading-[1.04] tracking-[-0.04em]">
                {role.title}
              </h1>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => scrollSectionIntoView("apply")}
                className="inline-flex min-h-[52px] items-center rounded-lg bg-foreground px-6 font-medium text-background transition-colors hover:bg-foreground/90"
              >
                Apply for this role
              </button>
              <button
                type="button"
                onClick={shareRole}
                className="inline-flex min-h-[52px] items-center gap-2 rounded-lg border border-white/30 bg-white/[0.08] px-5 font-medium transition-colors hover:bg-white/15"
              >
                <Share2 aria-hidden="true" className="h-4 w-4" />
                Share role
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="container-site flex flex-wrap items-start gap-x-20 gap-y-14 pb-32 pt-[72px]">
        <article className="flex min-w-0 max-w-[760px] flex-[2_1_600px] flex-col gap-12">
          <section className="flex flex-col gap-3.5">
            <h2 className="text-[1.625rem] font-medium tracking-[-0.02em]">About the role</h2>
            <p className="text-foreground/80">{role.summary}</p>
          </section>
          <DetailList title="What you will do" items={role.responsibilities} />
          <DetailList title="What we are looking for" items={role.requirements} />
          <DetailList title="Nice to have" items={role.niceToHave} />
          <section className="flex flex-col gap-3.5 rounded-[14px] bg-muted p-7">
            <h2 className="text-[1.375rem] font-medium tracking-[-0.02em]">Compensation</h2>
            <p className="text-foreground/80">
              We share the salary range for this role on the first call. It depends on experience and location, and
              full-time roles include the benefits listed on our careers page.
            </p>
          </section>

          <section
            id="apply"
            aria-labelledby="apply-title"
            className="flex flex-col gap-7 rounded-2xl border border-border p-6 md:p-10"
          >
            <div className="flex flex-col gap-2">
              <h2 id="apply-title" className="text-[1.875rem] font-medium tracking-[-0.03em]">
                Apply for this role
              </h2>
              <p className="text-[0.9375rem] text-muted-foreground">Fields marked required are needed to review your application.</p>
            </div>
            <JobApplicationForm roleTitle={role.title} />
          </section>
        </article>

        <aside aria-label="Role summary" className="flex min-w-0 flex-[1_1_320px] flex-col gap-8 lg:sticky lg:top-[calc(var(--site-header-height)+1rem)]">
          <div className="flex flex-col gap-5 rounded-2xl border border-border p-7">
            <dl className="flex flex-col">
              {[
                ["Team", role.team],
                ["Location", role.location],
                ["Type", role.type],
                ["Experience", role.experience],
              ].map(([term, value], index, rows) => (
                <div
                  key={term}
                  className={`flex justify-between gap-4 py-3 ${index < rows.length - 1 ? "border-b border-border" : ""}`}
                >
                  <dt className="text-muted-foreground">{term}</dt>
                  <dd className="m-0 font-medium">{value}</dd>
                </div>
              ))}
            </dl>
            <button
              type="button"
              onClick={() => scrollSectionIntoView("apply")}
              className="inline-flex min-h-[52px] items-center justify-center rounded-lg bg-foreground font-medium text-background transition-colors hover:bg-foreground/90"
            >
              Apply for this role
            </button>
          </div>
          <div className="flex flex-col">
            <h2 className="mb-2 text-[0.9375rem] font-medium text-muted-foreground">Other open roles</h2>
            {otherRoles.map((other) => (
              <Link
                key={other.slug}
                to={`/careers/${other.slug}`}
                className="flex justify-between gap-3 border-t border-border py-3.5 font-medium transition-colors hover:text-primary"
              >
                {other.title}
                <span className="shrink-0 font-normal text-muted-foreground">{other.type}</span>
              </Link>
            ))}
            <Link
              to="/careers#roles"
              className="flex items-center justify-between gap-3 border-y border-border py-3.5 font-medium transition-colors hover:text-primary"
            >
              All open roles
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
          <p className="text-[0.9375rem] text-muted-foreground">
            Questions about this role? Write to{" "}
            <a href="mailto:code@radcrew.org" className="text-foreground underline-offset-4 hover:underline">
              code@radcrew.org
            </a>
            .
          </p>
        </aside>
      </div>
    </main>
  );
};
