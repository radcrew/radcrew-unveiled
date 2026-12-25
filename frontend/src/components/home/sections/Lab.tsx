import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { ChevronRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { Reveal } from "@components/motion/Reveal";
import { fetchAssistantHealth, type AssistantHealth } from "@/lib/chatbot-api";
import { requestChat } from "@/lib/overlay-events";
import { AssistantPreview } from "../AssistantPreview";

/** How the backend answers, in the order `/chat` runs it (see backend/app/chatbot/graph). */
const steps = [
  { title: "Your question", detail: "Typed in the chat" },
  { title: "Input guardrails", detail: "Screens unsafe requests" },
  { title: "Router", detail: "Feedback, or a question to answer" },
  { title: "Retrieval", detail: "Finds the right pages in our knowledge base", accent: true },
  { title: "Streamed answer", detail: "Checked for private data and grounding" },
] as const;

const chip =
  "inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.03] px-3.5 py-2 font-mono text-[13px]";

/**
 * The chat assistant presented as one of RadCrew's AI products, with its live
 * status. The status is read once the section comes into view, so a visitor who
 * never scrolls this far never wakes the API.
 */
export const Lab = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "200px 0px" });
  // undefined while checking, null when the status could not be read.
  const [health, setHealth] = useState<AssistantHealth | null | undefined>(undefined);

  useEffect(() => {
    if (!inView) return;
    const controller = new AbortController();
    void fetchAssistantHealth(controller.signal).then((result) => {
      if (!controller.signal.aborted) setHealth(result);
    });
    return () => controller.abort();
  }, [inView]);

  const status =
    health === undefined
      ? { label: "Checking the assistant", dot: "bg-white/40 motion-safe:animate-pulse-soft" }
      : health?.online
        ? { label: "Assistant online", dot: "bg-[#5FD3B0]" }
        : { label: "Live status unavailable", dot: "bg-white/40" };

  return (
    <section ref={sectionRef} id="lab" aria-labelledby="lab-heading" className="relative overflow-hidden border-y border-border">
      <div aria-hidden="true" className="bg-grid absolute inset-0" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(50%_60%_at_80%_20%,rgb(46_91_255/0.18),transparent_70%)]"
      />
      <div className="container-site relative flex flex-col gap-12 py-28 md:py-32">
        <div className="flex flex-wrap items-center gap-12">
          <Reveal className="flex min-w-0 flex-[1_1_480px] flex-col gap-6">
            <p className="section-label">Built here</p>
            <h2 id="lab-heading" className="section-title">
              The assistant on this site is one of our AI products
            </h2>
            <p className="max-w-[560px] text-lg text-muted-foreground">
              It answers from our own knowledge base, checks every question and every answer, and streams its reply as
              it writes. It is built the way we build retrieval and agent features for clients.
            </p>
            <ul aria-live="polite" className="flex flex-wrap gap-2.5">
              <li className={chip}>
                <span aria-hidden="true" className={`h-2 w-2 rounded-full ${status.dot}`} />
                {status.label}
              </li>
              {health && health.documents > 0 && (
                <li className={chip}>{health.documents} documents in its knowledge base</li>
              )}
              <li className={chip}>Answers stream as they are written</li>
            </ul>
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => requestChat()}
                className="inline-flex min-h-[52px] items-center gap-2.5 rounded-lg bg-foreground px-6 font-medium text-background transition-colors hover:bg-foreground/90"
              >
                <Sparkles aria-hidden="true" className="h-4 w-4" />
                Ask the assistant
              </button>
              <Link
                to="/journal/retrieval-is-not-a-vector-database"
                className="inline-flex min-h-[52px] items-center rounded-lg border border-white/30 px-6 font-medium transition-colors hover:bg-white/10"
              >
                How retrieval goes wrong
              </Link>
            </div>
          </Reveal>
          <AssistantPreview />
        </div>

        <Reveal className="rounded-[18px] border border-border bg-[#0F1114] p-6 md:p-7">
          <p className="mb-5 font-mono text-[13px] text-muted-foreground">How a question becomes an answer</p>
          <ol className="grid gap-3 md:grid-cols-5 md:gap-0">
            {steps.map((step, index) => (
              <li key={step.title} className="relative flex md:pr-10 md:last:pr-0">
                <div
                  className={`spotlight flex w-full flex-col gap-1 rounded-xl border p-4 ${
                    "accent" in step ? "border-primary/70 bg-primary/10" : "border-white/10 bg-card"
                  }`}
                >
                  <span className="font-mono text-xs text-primary">{String(index + 1).padStart(2, "0")}</span>
                  <span className="font-medium">{step.title}</span>
                  <span className="text-sm text-muted-foreground">{step.detail}</span>
                </div>
                {index < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute right-2 top-1/2 hidden -translate-y-1/2 items-center md:flex"
                  >
                    <span className="h-px w-5 bg-[linear-gradient(90deg,#8AA4FF_50%,transparent_50%)] bg-[length:8px_1px] motion-safe:animate-flow-x" />
                    <ChevronRight className="-ml-1 h-3.5 w-3.5 text-primary-on-dark" />
                  </span>
                )}
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
};
