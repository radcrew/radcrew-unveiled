import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@components/motion/Reveal";
import { OpenRoles } from "@components/careers/OpenRoles";
import { placeholderBenefits, placeholderRoles } from "@components/home/placeholder-content";
import { fadeIn, staggerContainer } from "@components/home/motion";
import teamStandup from "@/assets/site/team-standup.webp";
import pairProgramming from "@/assets/site/pair-programming.webp";
import deepWork from "@/assets/site/deep-work.webp";
import codeReview from "@/assets/site/code-review.webp";
import engineeringOffice from "@/assets/site/engineering-office.webp";
import { scrollSectionIntoView } from "@/lib/scroll-to-section";

const facts = [
  { title: "Fully remote", detail: "Work from where you do your best work." },
  { title: "Senior peers only", detail: "Everyone here has shipped to production." },
  { title: "Product work", detail: "Real products for real clients, not ticket queues." },
  { title: `${placeholderRoles.length} open roles`, detail: "Across Web3, AI, product and infrastructure." },
];

const reasons = [
  {
    title: "Ownership from day one",
    detail: "You lead the technical decisions on your project and talk directly with the client.",
  },
  { title: "Colleagues you learn from", detail: "Every engineer is senior. Code review is a conversation between peers." },
  { title: "Products that ship", detail: "AI products, smart contracts and platforms that go to production and stay there." },
  { title: "Work you can talk about", detail: "Write about what you build, speak at conferences and contribute to open source." },
];

const life = [
  {
    image: pairProgramming,
    alt: "Two engineers pair programming at a shared desk",
    title: "Pairing on the hard parts",
    detail: "Two senior heads on the problems that matter.",
    position: "object-[35%_center]",
  },
  {
    image: deepWork,
    alt: "An engineer at a two-monitor desk working through code",
    title: "Time for deep work",
    detail: "Most of the week is focused, uninterrupted work.",
    position: "object-center",
  },
  {
    image: codeReview,
    alt: "Two engineers reviewing code together on a laptop",
    title: "Reviews between peers",
    detail: "Code review is a conversation, not a gate.",
    position: "object-center",
  },
];

const hiringSteps = [
  { title: "Application", detail: "Send a link to your CV and to work you are proud of." },
  { title: "Intro call", detail: "A conversation with an engineer about your experience and what you want next." },
  { title: "Technical session", detail: "We pair on a realistic problem from our work. No whiteboard puzzles." },
  { title: "Meet the team", detail: "Meet the people you would work with, then we make an offer." },
];

export const Careers = () => {
  const reduced = useReducedMotion();

  return (
    <main>
      <section aria-labelledby="careers-title" className="container-site flex flex-col gap-14 pt-[calc(var(--site-header-height)+4rem)]">
        <motion.div
          variants={staggerContainer}
          initial={reduced ? false : "hidden"}
          animate="visible"
          className="flex flex-wrap items-end gap-x-[72px] gap-y-8"
        >
          <motion.div variants={fadeIn} className="flex min-w-0 flex-[1.3_1_560px] flex-col gap-5">
            <p className="section-label">Careers at RadCrew</p>
            <h1
              id="careers-title"
              className="text-[clamp(2.875rem,5.4vw,4.875rem)] font-medium leading-none tracking-[-0.042em]"
            >
              Build real products with senior engineers.
            </h1>
          </motion.div>
          <motion.div variants={fadeIn} className="flex min-w-0 flex-[1_1_380px] flex-col gap-6">
            <p className="text-lg text-muted-foreground md:text-[1.1875rem]">
              We are growing the team. We hire experienced engineers who want ownership, interesting problems and
              colleagues they learn from.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => scrollSectionIntoView("roles")}
                className="inline-flex min-h-[52px] items-center rounded-lg bg-foreground px-6 font-medium text-background transition-colors hover:bg-foreground/90"
              >
                See open roles
              </button>
              <button
                type="button"
                onClick={() => scrollSectionIntoView("hiring")}
                className="inline-flex min-h-[52px] items-center rounded-lg border border-[#CFD2D8] px-6 font-medium transition-colors hover:bg-muted"
              >
                How we hire
              </button>
            </div>
          </motion.div>
        </motion.div>

        <Reveal>
          <figure className="relative m-0 overflow-hidden rounded-2xl bg-graphite">
            <img
              src={teamStandup}
              alt="Engineers in a relaxed stand-up around a table"
              className="block aspect-[4/3] w-full object-cover sm:aspect-[21/9]"
            />
            <figcaption className="glass-dark absolute bottom-4 left-4 right-4 flex flex-wrap items-center gap-x-7 gap-y-4 rounded-2xl p-4 pl-6 sm:bottom-6 sm:left-6 sm:right-auto">
              <span className="flex flex-col gap-0.5">
                <span className="text-sm text-white/80">Hiring now</span>
                <span className="text-[1.375rem] font-medium tracking-[-0.02em]">
                  {placeholderRoles.length} open roles, all remote
                </span>
              </span>
              <button
                type="button"
                onClick={() => scrollSectionIntoView("roles")}
                className="inline-flex min-h-11 items-center rounded-lg bg-white px-4 text-[0.9375rem] font-medium text-foreground"
              >
                See open roles
              </button>
            </figcaption>
          </figure>
        </Reveal>

        <dl className="grid border-y border-border sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((fact, index) => (
            <div
              key={fact.title}
              className={`flex flex-col gap-1.5 py-7 sm:px-6 ${index === 0 ? "sm:pl-0" : ""} ${index > 0 ? "lg:border-l lg:border-border" : ""}`}
            >
              <dt className="text-[1.375rem] font-medium tracking-[-0.02em]">{fact.title}</dt>
              <dd className="m-0 text-[0.9375rem] text-muted-foreground">{fact.detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="why-title" className="container-site flex flex-wrap gap-x-[72px] gap-y-10 py-28 md:py-32">
        <div className="flex flex-[1_1_340px] flex-col gap-3.5">
          <p className="section-label">Why RadCrew</p>
          <h2 id="why-title" className="section-title">
            Why engineers join us
          </h2>
        </div>
        <Reveal className="grid min-w-0 flex-[2_1_640px] gap-x-10 gap-y-12 sm:grid-cols-2">
          {reasons.map((reason) => (
            <div key={reason.title} className="flex flex-col gap-2.5 border-t border-foreground pt-5">
              <h3 className="text-[1.375rem] font-medium tracking-[-0.02em]">{reason.title}</h3>
              <p className="text-muted-foreground">{reason.detail}</p>
            </div>
          ))}
        </Reveal>
      </section>

      <section aria-labelledby="life-title" className="container-site flex flex-col gap-10 pb-28 md:pb-32">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <div className="flex flex-col gap-3.5">
            <p className="section-label">Life at RadCrew</p>
            <h2 id="life-title" className="section-title">
              How we work together
            </h2>
          </div>
          <p className="max-w-[460px] text-muted-foreground">
            Most of the week is focused work. The rest is pairing, reviews and demos with the people we build for.
          </p>
        </div>
        <Reveal className="grid gap-4 md:grid-cols-3">
          {life.map((item) => (
            <figure key={item.title} className="group relative m-0 overflow-hidden rounded-[18px] bg-graphite">
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                className={`block aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${item.position}`}
              />
              <figcaption className="glass-dark absolute inset-x-4 bottom-4 flex flex-col gap-0.5 rounded-[14px] px-4 py-3.5">
                <span className="font-medium">{item.title}</span>
                <span className="text-sm text-white/80">{item.detail}</span>
              </figcaption>
            </figure>
          ))}
        </Reveal>
      </section>

      <section id="roles" aria-labelledby="roles-title" className="bg-muted">
        <div className="container-site flex flex-col gap-8 py-28 md:py-32">
          <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
            <div className="flex flex-col gap-3.5">
              <p className="section-label">Open roles</p>
              <h2 id="roles-title" className="section-title">
                {placeholderRoles.length} open positions
              </h2>
            </div>
            <p className="text-[0.9375rem] text-muted-foreground">All roles are remote.</p>
          </div>
          <OpenRoles roles={placeholderRoles} />
          <p className="text-muted-foreground">
            Don&apos;t see the right role?{" "}
            <a href="#open-application" className="font-medium text-foreground underline-offset-4 hover:underline">
              Send an open application
            </a>
            .
          </p>
        </div>
      </section>

      <section id="hiring" aria-labelledby="hiring-title" className="container-site flex flex-col gap-12 py-28 md:py-32">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <div className="flex flex-col gap-3.5">
            <p className="section-label">Hiring process</p>
            <h2 id="hiring-title" className="section-title">
              How we hire
            </h2>
          </div>
          <p className="max-w-[460px] text-muted-foreground">
            Four steps, all with engineers. We tell you where you stand after every one.
          </p>
        </div>
        <Reveal>
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {hiringSteps.map((step, index) => (
              <li key={step.title} className="flex flex-col gap-2.5 border-t border-foreground pt-5">
                <span className="font-mono text-[13px] text-primary">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="text-[1.375rem] font-medium">{step.title}</h3>
                <p className="text-muted-foreground">{step.detail}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      <section aria-labelledby="benefits-title" className="relative overflow-hidden bg-graphite text-white">
        <img src={engineeringOffice} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-50" />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgb(17 19 23 / 0.94) 0%, rgb(17 19 23 / 0.8) 45%, rgb(17 19 23 / 0.62) 100%)",
          }}
        />
        <div className="container-site relative flex flex-wrap gap-x-[72px] gap-y-12 py-28 md:py-32">
          <div className="flex flex-[1_1_340px] flex-col gap-3.5">
            <p className="section-label text-white/60">Benefits</p>
            <h2 id="benefits-title" className="section-title">
              What we offer
            </h2>
          </div>
          <Reveal className="grid min-w-0 flex-[2_1_640px] gap-4 sm:grid-cols-2">
            {placeholderBenefits.map((benefit) => (
              <div key={benefit.title} className="glass flex flex-col gap-1.5 rounded-[14px] p-6 transition-transform duration-500 hover:-translate-y-1">
                <span className="text-[1.1875rem] font-medium">{benefit.title}</span>
                <span className="text-[0.9375rem] text-[#B4B8C0]">{benefit.detail}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section id="open-application" aria-labelledby="open-title" className="bg-[#0A0B0D] text-white">
        <div className="container-site flex flex-wrap items-end justify-between gap-x-12 gap-y-8 py-28">
          <div className="flex max-w-[720px] flex-col gap-4">
            <h2 id="open-title" className="text-[clamp(2.5rem,4.6vw,4.125rem)] font-medium leading-[1.02] tracking-[-0.04em]">
              Don&apos;t see the right role?
            </h2>
            <p className="max-w-[50ch] text-lg text-[#B4B8C0]">
              We always want to hear from senior engineers. Tell us what you build and what you want to work on next.
            </p>
          </div>
          <a
            href="mailto:code@radcrew.org?subject=Open%20application"
            className="inline-flex min-h-14 items-center gap-2.5 rounded-lg bg-white px-7 font-medium text-foreground transition-colors hover:bg-white/90"
          >
            Send an open application
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
      </section>
    </main>
  );
};
