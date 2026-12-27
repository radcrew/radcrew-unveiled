import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@components/ui/accordion";
import { Reveal } from "@components/motion/Reveal";
import { faqs } from "../static-data";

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
        <Accordion type="single" collapsible className="w-full border-b border-border">
          {faqs.map((faq, index) => (
            <AccordionItem key={faq.question} value={`item-${index}`} className="border-border">
              <AccordionTrigger className="py-5 text-left text-lg font-medium hover:text-primary hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-base leading-relaxed text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </div>
  </section>
);
