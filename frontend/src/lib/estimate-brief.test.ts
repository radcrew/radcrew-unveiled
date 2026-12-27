import { describe, expect, it } from "vitest";
import { estimateSteps } from "@/content/estimator";
import { formatBrief, isStepAnswered, pick, suggestedEngagement, type EstimateAnswers } from "./estimate-brief";

const step = (id: string) => estimateSteps.find((s) => s.id === id)!;

describe("estimate brief", () => {
  it("replaces the pick on a single-choice step and toggles it on a multiple-choice one", () => {
    let answers: EstimateAnswers = {};
    answers = pick(answers, step("stage"), "idea");
    answers = pick(answers, step("stage"), "prototype");
    expect(answers.stage).toEqual(["prototype"]);

    answers = pick(answers, step("platforms"), "web");
    answers = pick(answers, step("platforms"), "ios");
    answers = pick(answers, step("platforms"), "web");
    expect(answers.platforms).toEqual(["ios"]);
  });

  it("requires a pick on single-choice steps only", () => {
    expect(isStepAnswered(step("service"), {})).toBe(false);
    expect(isStepAnswered(step("service"), { service: ["audits"] })).toBe(true);
    expect(isStepAnswered(step("features"), {})).toBe(true);
  });

  it("suggests a way of working from the product's stage", () => {
    expect(suggestedEngagement(estimateSteps, { stage: ["idea"] })).toBe("Fixed-scope project");
    expect(suggestedEngagement(estimateSteps, {})).toBeUndefined();
  });

  it("writes every question, with labels rather than values", () => {
    const brief = formatBrief(
      estimateSteps,
      { service: ["web-platforms"], stage: ["live-growing"], platforms: ["web", "ios"] },
      { name: "Ada", email: "ada@example.com", notes: "  We have a design system.  " },
    );
    expect(brief).toContain("What do you need? Web platforms");
    expect(brief).toContain("Where should it run? Web, iOS");
    expect(brief).toContain("What does it need? Not answered");
    expect(brief).toContain("Likely starting point: Team extension");
    expect(brief.endsWith("We have a design system.")).toBe(true);
    expect(brief).not.toContain("Company:");
  });
});
