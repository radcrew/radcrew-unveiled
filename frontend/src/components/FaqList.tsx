import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@components/ui/accordion";

type FaqListProps = { faqs: readonly { question: string; answer: string }[] };

/** Questions that open one at a time. */
export const FaqList = ({ faqs }: FaqListProps) => (
  <Accordion type="single" collapsible className="w-full border-b border-border">
    {faqs.map((faq, index) => (
      <AccordionItem key={faq.question} value={`item-${index}`} className="border-border">
        <AccordionTrigger className="py-5 text-left text-lg font-medium hover:text-primary hover:no-underline">{faq.question}</AccordionTrigger>
        <AccordionContent className="pb-5 text-base leading-relaxed text-muted-foreground">{faq.answer}</AccordionContent>
      </AccordionItem>
    ))}
  </Accordion>
);
