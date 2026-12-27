import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react";
import { Input } from "@components/ui/input";
import { Textarea } from "@components/ui/textarea";
import { SamplePill } from "@components/SamplePill";
import { estimateNextSteps, estimateSteps } from "@/content/estimator";
import { formatBrief, isStepAnswered, pick, pickedLabels, suggestedEngagement, type EstimateAnswers } from "@/lib/estimate-brief";
import { getWeb3FormsAccessKey, submitWeb3Form } from "@/lib/web3forms-submit";
import { useToast } from "@/hooks/use-toast";
import { OptionButton } from "./OptionButton";

const fieldClassName =
  "h-12 rounded-lg border-white/15 bg-white/[0.06] text-white placeholder:text-white/40 focus-visible:ring-primary-on-dark focus-visible:ring-offset-0";

/** The questions, then a last step for the summary and contact details. */
const lastStep = estimateSteps.length;

/** A short questionnaire that ends in a written brief sent to RadCrew, not in a price. */
export const Estimator = () => {
  const { toast } = useToast();
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<EstimateAnswers>({});
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  // After the visitor moves between steps, focus the new question so a screen reader announces it.
  useEffect(() => {
    if (moved.current) headingRef.current?.focus();
    moved.current = true;
  }, [stepIndex, sent]);

  const step = estimateSteps[stepIndex];
  const engagement = suggestedEngagement(estimateSteps, answers);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const contact = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      company: String(data.get("company") ?? "").trim() || undefined,
      notes: String(data.get("notes") ?? ""),
    };
    if (!getWeb3FormsAccessKey()) {
      toast({
        title: "Email us directly",
        description: "Set VITE_WEB3FORMS_ACCESS_KEY for the form, or write to code@radcrew.org.",
        variant: "destructive",
      });
      return;
    }
    setPending(true);
    try {
      await submitWeb3Form({
        subject: "RadCrew: estimate request",
        from_name: contact.name,
        email: contact.email,
        message: formatBrief(estimateSteps, answers, contact),
      });
      setSent(true);
    } catch {
      toast({
        title: "Something went wrong.",
        description: "Please try again later or email code@radcrew.org.",
        variant: "destructive",
      });
    } finally {
      setPending(false);
    }
  }

  if (sent) {
    return (
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-3">
          <h2 ref={headingRef} tabIndex={-1} className="text-[clamp(2rem,3.6vw,3rem)] font-medium tracking-[-0.04em] text-white outline-none">
            Brief received.
          </h2>
          <p className="max-w-[52ch] text-lg text-white/70">Here is what happens next.</p>
        </div>
        <ol className="grid gap-4 md:grid-cols-3">
          {estimateNextSteps.steps.map((next, index) => (
            <li key={next.title} className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
              <span className="font-mono text-[13px] text-primary-on-dark">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="text-lg font-medium text-white">{next.title}</h3>
              <p className="text-white/70">{next.detail}</p>
            </li>
          ))}
        </ol>
        <SamplePill note={estimateNextSteps.sample} />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium text-white/60">
          Step {stepIndex + 1} of {lastStep + 1}
        </p>
        <div
          role="progressbar"
          aria-label="Estimate progress"
          aria-valuemin={1}
          aria-valuemax={lastStep + 1}
          aria-valuenow={stepIndex + 1}
          className="h-1 overflow-hidden rounded-full bg-white/10"
        >
          <div className="h-full rounded-full bg-primary-on-dark transition-[width] duration-300" style={{ width: `${((stepIndex + 1) / (lastStep + 1)) * 100}%` }} />
        </div>
      </div>

      {step ? (
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <h2 ref={headingRef} tabIndex={-1} className="text-[clamp(2rem,3.6vw,3rem)] font-medium tracking-[-0.04em] text-white outline-none">
              {step.question}
            </h2>
            <p className="text-white/60">{step.help}</p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {step.options.map((option) => (
              <li key={option.value}>
                <OptionButton
                  option={option}
                  selected={answers[step.id]?.includes(option.value) ?? false}
                  onToggle={() => setAnswers((current) => pick(current, step, option.value))}
                />
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button type="button" onClick={() => setStepIndex(stepIndex - 1)} disabled={stepIndex === 0} className="btn-ghost disabled:invisible">
              <ArrowLeft aria-hidden="true" className="h-5 w-5" />
              Back
            </button>
            <button type="button" onClick={() => setStepIndex(stepIndex + 1)} disabled={!isStepAnswered(step, answers)} className="btn-primary disabled:opacity-40">
              {step.multiple && (answers[step.id]?.length ?? 0) === 0 ? "Skip" : "Next"}
              <ArrowRight aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <h2 ref={headingRef} tabIndex={-1} className="text-[clamp(2rem,3.6vw,3rem)] font-medium tracking-[-0.04em] text-white outline-none">
              Your brief
            </h2>
            <p className="text-white/60">Check your answers, then tell us where to reply. An engineer replies with a scoped estimate.</p>
          </div>
          <dl className="grid gap-x-10 gap-y-5 rounded-2xl border border-white/10 p-6 md:grid-cols-2">
            {estimateSteps.map((answered, index) => (
              <div key={answered.id} className="flex flex-col gap-1">
                <dt className="flex items-center gap-3 text-sm text-white/55">
                  {answered.question}
                  <button type="button" onClick={() => setStepIndex(index)} className="text-primary-on-dark underline-offset-4 hover:underline">
                    Change<span className="sr-only">: {answered.question}</span>
                  </button>
                </dt>
                <dd className="m-0 text-white">{pickedLabels(answered, answers).join(", ") || "Not answered"}</dd>
              </div>
            ))}
            {engagement && (
              <div className="flex flex-col gap-1 md:col-span-2">
                <dt className="text-sm text-white/55">Likely starting point</dt>
                <dd className="m-0 text-white">{engagement}</dd>
              </div>
            )}
          </dl>
          <div className="grid gap-5 md:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm font-medium text-white/80">
              Full name
              <Input name="name" required autoComplete="name" placeholder="Jane Doe" className={fieldClassName} />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium text-white/80">
              Work email
              <Input name="email" type="email" required autoComplete="email" placeholder="jane@company.com" className={fieldClassName} />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium text-white/80 md:col-span-2">
              Company (optional)
              <Input name="company" autoComplete="organization" className={fieldClassName} />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium text-white/80 md:col-span-2">
              Anything else we should know? (optional)
              <Textarea
                name="notes"
                rows={4}
                className="rounded-lg border-white/15 bg-white/[0.06] text-white placeholder:text-white/40 focus-visible:ring-primary-on-dark focus-visible:ring-offset-0"
              />
            </label>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button type="button" onClick={() => setStepIndex(lastStep - 1)} className="btn-ghost">
              <ArrowLeft aria-hidden="true" className="h-5 w-5" />
              Back
            </button>
            <button type="submit" disabled={pending} className="btn-primary disabled:opacity-60">
              {pending && <Loader2 aria-hidden="true" className="h-5 w-5 animate-spin" />}
              Send my brief
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
