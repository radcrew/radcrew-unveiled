import { Reveal } from "@components/motion/Reveal";
import deepWork from "@/assets/site/deep-work.webp";
import architectureReview from "@/assets/site/architecture-review.webp";
import pairProgramming from "@/assets/site/pair-programming.webp";
import releaseDashboard from "@/assets/site/release-dashboard.webp";

const Caption = ({ children }: { children: string }) => (
  <figcaption className="glass-dark absolute bottom-4 left-4 rounded-full px-3.5 py-2 text-sm font-medium">
    {children}
  </figcaption>
);

const figureClassName = "group relative m-0 overflow-hidden rounded-[18px] bg-graphite";
const imageZoom = "transition-transform duration-700 ease-out group-hover:scale-[1.04]";

export const Inside = () => (
  <section aria-labelledby="inside-heading" className="container-site flex flex-col gap-10 py-28 md:py-32">
    <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
      <div className="flex max-w-[720px] flex-col gap-3.5">
        <p className="section-label">Inside RadCrew</p>
        <h2 id="inside-heading" className="section-title">
          The people you meet are the people who build
        </h2>
      </div>
      <p className="max-w-[440px] text-muted-foreground">
        Deep work on hard problems, design reviews before code is written, pair programming on the tricky parts, and a
        working demo with your team every week.
      </p>
    </div>

    <Reveal className="flex flex-wrap gap-4">
      <figure className={`${figureClassName} min-h-[420px] min-w-0 flex-[1_1_520px]`}>
        <img
          src={deepWork}
          alt="An engineer at a two-monitor desk working through code"
          loading="lazy"
          className={`absolute inset-0 h-full w-full object-cover ${imageZoom}`}
        />
        <Caption>Deep work</Caption>
      </figure>
      <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-4">
        <figure className={figureClassName}>
          <img
            src={architectureReview}
            alt="Engineers discussing a system design together"
            loading="lazy"
            className={`block aspect-video w-full object-cover ${imageZoom}`}
          />
          <Caption>Architecture review</Caption>
        </figure>
        <div className="flex flex-wrap gap-4">
          <figure className={`${figureClassName} min-w-0 flex-[1_1_220px]`}>
            <img
              src={pairProgramming}
              alt="Two engineers pair programming at a shared desk"
              loading="lazy"
              className={`block aspect-[4/3] w-full object-cover ${imageZoom}`}
            />
            <Caption>Pair programming</Caption>
          </figure>
          <figure className={`${figureClassName} min-w-0 flex-[1_1_220px]`}>
            <img
              src={releaseDashboard}
              alt="A laptop showing a release dashboard"
              loading="lazy"
              className={`block aspect-[4/3] w-full object-cover ${imageZoom}`}
            />
            <Caption>Weekly demo</Caption>
          </figure>
        </div>
      </div>
    </Reveal>
  </section>
);
