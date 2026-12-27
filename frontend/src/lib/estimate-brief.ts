import type { EstimateStep } from "@/content/estimator";

/** The visitor's picks, by step id. A single-choice step holds at most one value. */
export type EstimateAnswers = Partial<Record<EstimateStep["id"], string[]>>;

export type BriefContact = { name: string; email: string; company?: string; notes?: string };

/** A single-choice step needs its pick; a multiple-choice step may be left empty. */
export const isStepAnswered = (step: EstimateStep, answers: EstimateAnswers) =>
  step.multiple || (answers[step.id]?.length ?? 0) === 1;

/** Toggles a pick: a single-choice step swaps its value, a multiple-choice step adds or removes it. */
export const pick = (answers: EstimateAnswers, step: EstimateStep, value: string): EstimateAnswers => {
  const current = answers[step.id] ?? [];
  const next = step.multiple
    ? current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value]
    : [value];
  return { ...answers, [step.id]: next };
};

/** The labels picked for one step, in the order the options are listed. */
export const pickedLabels = (step: EstimateStep, answers: EstimateAnswers) =>
  step.options.filter((option) => answers[step.id]?.includes(option.value)).map((option) => option.label);

/** The way of working the answers point to, if any of them suggests one. */
export const suggestedEngagement = (steps: EstimateStep[], answers: EstimateAnswers) =>
  steps.flatMap((step) => step.options.filter((o) => o.suggests && answers[step.id]?.includes(o.value))).map((o) => o.suggests)[0];

/** The brief as plain text, for the email RadCrew receives. */
export const formatBrief = (steps: EstimateStep[], answers: EstimateAnswers, contact: BriefContact) => {
  const lines = [`Name: ${contact.name}`, `Email: ${contact.email}`];
  if (contact.company) lines.push(`Company: ${contact.company}`);
  lines.push("");
  for (const step of steps) {
    const labels = pickedLabels(step, answers);
    lines.push(`${step.question} ${labels.length > 0 ? labels.join(", ") : "Not answered"}`);
  }
  const engagement = suggestedEngagement(steps, answers);
  if (engagement) lines.push(`Likely starting point: ${engagement}`);
  if (contact.notes?.trim()) lines.push("", contact.notes.trim());
  return lines.join("\n");
};
