import { describe, expect, it } from "vitest";
import { projects } from "./projects";
import { servicePages } from "./service-pages";
import { services } from "./services";
import { techByName } from "./technology";

describe("service pages", () => {
  it("gives every service a page, and no page to a service that does not exist", () => {
    expect(Object.keys(servicePages).sort()).toEqual(services.map((s) => s.slug).sort());
  });

  it("names only technologies with a logo and projects that exist", () => {
    const projectSlugs = new Set(projects.map((p) => p.slug));
    for (const [slug, page] of Object.entries(servicePages)) {
      for (const name of page.tech) expect(techByName.has(name), `${slug}: ${name}`).toBe(true);
      for (const project of page.projects) expect(projectSlugs.has(project), `${slug}: ${project}`).toBe(true);
    }
  });

  it("gives every page something to say", () => {
    for (const [slug, page] of Object.entries(servicePages)) {
      expect(page.deliverables.length, slug).toBeGreaterThan(0);
      expect(page.faqs.length, slug).toBeGreaterThan(0);
    }
  });
});
