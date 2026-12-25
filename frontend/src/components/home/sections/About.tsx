import { ArrowRight } from "lucide-react";
import { Reveal } from "@components/motion/Reveal";
import { scrollSectionIntoView } from "@/lib/scroll-to-section";

export const About = () => (
  <section aria-labelledby="about-heading" className="container-site flex flex-wrap gap-x-12 gap-y-6 pb-28 pt-28 md:pt-32">
    <h2 id="about-heading" className="section-label shrink-0 basis-[260px] pt-2.5">
      Who we are
    </h2>
    <Reveal className="flex min-w-0 flex-[1_1_640px] flex-col gap-8">
      <p className="text-[clamp(1.75rem,2.7vw,2.5rem)] leading-[1.28] tracking-[-0.025em]">
        RadCrew is a product engineering company. Every team is made of senior engineers, so the people you meet on the
        first call are the people who build your product.{" "}
        <span className="text-[#6B7079]">We work in your repository and your process, and we stay after launch.</span>
      </p>
      <a
        href="#company"
        onClick={(event) => {
          event.preventDefault();
          scrollSectionIntoView("company");
        }}
        className="inline-flex items-center gap-2 self-start border-b border-foreground pb-0.5 font-medium transition-colors hover:border-primary hover:text-primary"
      >
        About the company
        <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
      </a>
    </Reveal>
  </section>
);
