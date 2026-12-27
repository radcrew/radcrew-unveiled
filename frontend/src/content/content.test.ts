import { describe, expect, it } from "vitest";
import { benefits, openRoles } from "./careers";
import { caseStudies } from "./case-studies";
import { aboutStory, crewCopy, heroCopy } from "./company";
import { crew } from "./crew";
import { estimateNextSteps } from "./estimator";
import { journalPosts } from "./journal";
import { PROJECT_KIND_LABELS, projects } from "./projects";
import { servicePages } from "./service-pages";
import { services } from "./services";
import { clientTestimonials, proofStats, reviewProfile } from "./proof";
import type { Sample } from "./sample";
import { sampleTestimonials } from "./testimonials";
// The tracker lives in the repo-wide docs folder; Vite reads it as text.
import tracker from "../../../docs/sample-content.md?raw";

/** Every list that can hold sample items, each item named as the tracker names it. */
const named: { list: string; name: string; item: Sample }[] = [
  { list: "company", name: "Hero copy", item: heroCopy },
  { list: "company", name: "Crew and agents copy", item: crewCopy },
  { list: "company", name: "About story", item: aboutStory },
  { list: "estimator", name: "Estimate next steps", item: estimateNextSteps },
  ...crew.map((member) => ({ list: "crew", name: `${member.name} profile`, item: member })),
  ...services.map((service) => ({ list: "servicePages", name: `${service.title} page`, item: servicePages[service.slug] })),
  ...projects.map((item) => ({ list: "projects", name: item.title, item })),
  ...projects.map((project) => ({ list: "caseStudies", name: `${project.title} case study`, item: caseStudies[project.slug] })),
  ...journalPosts.map((item) => ({ list: "journalPosts", name: item.title, item })),
  ...openRoles.map((item) => ({ list: "openRoles", name: item.title, item })),
  ...benefits.map((item) => ({ list: "benefits", name: item.title, item })),
  ...sampleTestimonials.map((item) => ({ list: "sampleTestimonials", name: item.clientName, item })),
];
const samples = named.filter(({ item }) => item.sample !== undefined);

/** The bold names listed under "## Sample items", up to the next top-level section. */
function trackedNames(): string[] {
  const section = tracker.split(/^## /m).find((part) => part.startsWith("Sample items")) ?? "";
  return [...section.matchAll(/^- \*\*(.+?)\*\*/gm)].map((match) => match[1]);
}

describe("sample content", () => {
  it("gives every sample item a note saying what replaces it", () => {
    for (const { list, name, item } of samples) {
      expect(item.sample?.trim(), `${list}: ${name}`).toBeTruthy();
    }
  });

  it("lists every sample item in docs/sample-content.md", () => {
    const tracked = new Set(trackedNames());
    const missing = samples.map(({ name }) => name).filter((name) => !tracked.has(name));
    expect(missing).toEqual([]);
  });

  it("lists nothing in docs/sample-content.md that is no longer sample", () => {
    const sampleNames = new Set(samples.map(({ name }) => name));
    const stale = trackedNames().filter((name) => !sampleNames.has(name));
    expect(stale).toEqual([]);
  });
});

describe("real-only proof", () => {
  it("never holds sample testimonials or stats", () => {
    expect(clientTestimonials.filter((t) => (t as Sample).sample !== undefined)).toEqual([]);
    expect(proofStats.filter((s) => (s as Sample).sample !== undefined)).toEqual([]);
  });

  it("only links a review profile that could be real", () => {
    if (reviewProfile === null) return;
    expect(reviewProfile.url).toMatch(/^https:\/\//);
    expect(reviewProfile.rating).toBeGreaterThan(0);
    expect(reviewProfile.rating).toBeLessThanOrEqual(5);
    expect(reviewProfile.reviewCount).toBeGreaterThan(0);
  });
});

describe("projects", () => {
  it("labels every project as our product or a client project", () => {
    for (const project of projects) expect(PROJECT_KIND_LABELS[project.kind], project.title).toBeTruthy();
  });

  it("gives every project and post a unique slug, since each becomes a URL", () => {
    for (const list of [projects, journalPosts]) {
      const slugs = list.map((item) => item.slug);
      expect(new Set(slugs).size).toBe(slugs.length);
    }
  });
});
