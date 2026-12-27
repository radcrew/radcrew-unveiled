import { FaqList } from "@components/FaqList";
import { Reveal } from "@components/motion/Reveal";
import { faqs } from "@/content/faqs";

export const Faq = () => (
  <section id="faq" aria-labelledby="faq-heading" className="border-t border-border">
    <div className="container-site flex flex-wrap gap-x-12 gap-y-8 py-28 md:py-32">
      <div className="flex flex-[1_1_300px] flex-col gap-3.5">
        <p className="eyebrow">Questions</p>
        <h2 id="faq-heading" className="text-[clamp(2.125rem,3.4vw,3rem)] font-medium leading-[1.06] tracking-[-0.035em]">
          What clients ask <span className="accent-serif">before they start.</span>
        </h2>
      </div>
      <Reveal className="min-w-0 flex-[2_1_640px]">
        <FaqList faqs={faqs} />
      </Reveal>
    </div>
  </section>
);
