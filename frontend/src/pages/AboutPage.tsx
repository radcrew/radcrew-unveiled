import { PageHeader } from "@components/PageHeader";
import { CtaBand } from "@components/CtaBand";
import { About } from "@components/home/sections/About";
import { Company } from "@components/home/sections/Company";
import { HowWeWork } from "@components/home/sections/HowWeWork";
import { Technology } from "@components/home/sections/Technology";

/** The company page, composed from the home page's company sections until it gets its own story and the crew. */
export const AboutPage = () => (
  <main className="min-h-[100dvh] bg-background">
    <PageHeader eyebrow="About" title="About RadCrew" />
    <About />
    <Company />
    <HowWeWork />
    <Technology />
    <CtaBand />
  </main>
);
