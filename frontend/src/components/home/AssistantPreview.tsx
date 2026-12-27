import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { Send, Sparkles } from "lucide-react";
import { requestChat } from "@/lib/overlay-events";
import { faqs } from "@/content/faqs";

const findFaq = (question: string) => faqs.find((faq) => faq.question === question) ?? faqs[0];

/** A real exchange, taken from the FAQ the assistant answers from. */
const sample = findFaq("Can you work inside our existing codebase and process?");
const followUps = [findFaq("Who actually writes the code?"), findFaq("How quickly can you start?")];
const answerWords = sample.answer.split(" ");
const WORD_MS = 55;

/**
 * A chat window for the lab section. The sample answer streams in word by word
 * once it scrolls into view, the way the real assistant replies; the follow-up
 * questions and the input open the real chat. The transcript repeats the FAQ,
 * so it is hidden from assistive tech while the buttons stay reachable.
 */
export const AssistantPreview = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (reduced) {
      setShown(answerWords.length);
      return;
    }
    if (!inView) return;
    const timer = window.setInterval(() => {
      setShown((count) => {
        if (count >= answerWords.length) window.clearInterval(timer);
        return Math.min(count + 1, answerWords.length);
      });
    }, WORD_MS);
    return () => window.clearInterval(timer);
  }, [inView, reduced]);

  const streaming = shown < answerWords.length;

  return (
    <div
      ref={ref}
      className="flex min-w-0 flex-[1_1_440px] flex-col overflow-hidden rounded-[18px] border border-white/10 bg-card shadow-[0_30px_80px_-30px_rgb(0_0_0/0.8)]"
    >
      <div className="flex items-center gap-3 border-b border-white/[0.08] bg-[#0C0D10] px-[18px] py-3.5">
        <span className="grid h-8 w-8 place-items-center rounded-full border border-primary-on-dark/30 bg-primary-on-dark/15">
          <Sparkles aria-hidden="true" className="h-4 w-4 text-primary-on-dark" />
        </span>
        <span className="flex flex-col leading-tight">
          <span className="text-sm font-medium">RadCrew</span>
          <span className="text-xs text-primary-on-dark/85">AI assistant</span>
        </span>
      </div>

      <div className="flex flex-col gap-3 px-[18px] py-5 text-sm leading-relaxed">
        <div aria-hidden="true" className="flex flex-col gap-3">
          <p className="m-0 max-w-[80%] self-end rounded-2xl rounded-br-sm bg-[#2E5BFF] px-3.5 py-2.5 text-white">
            {sample.question}
          </p>
          {/* The full answer reserves the bubble's height so the page does not jump as words arrive. */}
          <p className="relative m-0 max-w-[88%] rounded-2xl rounded-bl-sm border border-white/[0.08] bg-white/5 px-3.5 py-3 text-[#E4E6EA]">
            <span className="invisible">{sample.answer}</span>
            <span className="absolute inset-0 px-3.5 py-3">
              {answerWords.slice(0, shown).join(" ")}
              {streaming && (
                <span className="ml-0.5 inline-block h-[1em] w-0.5 bg-primary-on-dark align-[-2px] motion-safe:animate-caret" />
              )}
            </span>
          </p>
        </div>
        <div className="flex flex-col items-start gap-2 pt-1">
          {followUps.map((faq) => (
            <button
              key={faq.question}
              type="button"
              onClick={() => requestChat(faq.question)}
              className="rounded-xl border border-primary-on-dark/30 bg-white/[0.03] px-3 py-2 text-left text-xs text-[#E4E6EA] transition-colors hover:border-primary-on-dark/60 hover:bg-white/[0.06]"
            >
              {faq.question}
            </button>
          ))}
        </div>
      </div>

      <div className="border-t border-white/[0.08] px-4 pb-4 pt-3">
        <button
          type="button"
          onClick={() => requestChat()}
          className="flex w-full items-center justify-between gap-3 rounded-xl border border-white/[0.12] bg-white/5 py-3 pl-4 pr-1.5 text-left text-sm text-white/60 transition-colors hover:border-white/25"
        >
          Ask anything about our work
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#2E5BFF] text-white">
            <Send aria-hidden="true" className="h-4 w-4" />
          </span>
        </button>
      </div>
    </div>
  );
};
