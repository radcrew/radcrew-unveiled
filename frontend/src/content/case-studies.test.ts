import { describe, expect, it } from "vitest";
import { caseStudies } from "./case-studies";
import { projects } from "./projects";

describe("case studies", () => {
  it("gives every project a case study, and none to a project that does not exist", () => {
    expect(Object.keys(caseStudies).sort()).toEqual(projects.map((p) => p.slug).sort());
  });

  it("points features only at screenshots the project has", () => {
    for (const project of projects) {
      for (const feature of caseStudies[project.slug].features) {
        if (feature.image === undefined) continue;
        expect(project.images[feature.image], `${project.slug}: ${feature.title}`).toBeDefined();
      }
    }
  });

  it("links out only over https", () => {
    for (const study of Object.values(caseStudies)) {
      if (study.link) expect(study.link.href).toMatch(/^https:\/\//);
    }
  });
});
