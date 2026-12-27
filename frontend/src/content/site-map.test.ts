import { describe, expect, it } from "vitest";
import { journalPosts } from "./journal";
import { openRoles } from "./careers";
import { projects } from "./projects";
import { services } from "./services";
import { footerColumns, paths, primaryCta, primaryNav } from "./site-map";

/** Every page the site renders, as `App.tsx` routes them. */
const pages = new Set<string>([
  paths.home,
  paths.services,
  ...services.map((s) => paths.service(s.slug)),
  paths.work,
  ...projects.map((p) => paths.project(p.slug)),
  paths.about,
  paths.contact,
  paths.estimate,
  paths.careers,
  ...openRoles.map((r) => `${paths.careers}/${r.slug}`),
  paths.journal,
  ...journalPosts.map((p) => `${paths.journal}/${p.slug}`),
]);

const navTargets = primaryNav.flatMap((entry) => [
  entry.to,
  ...(entry.columns ?? []).flatMap((column) => column.links.map((link) => link.to)),
]);
const footerTargets = footerColumns.flatMap((column) => column.links.flatMap((link) => ("to" in link ? [link.to] : [])));

describe("site map", () => {
  it("links only to pages that exist", () => {
    const broken = [...navTargets, ...footerTargets, primaryCta.to].filter((to) => !pages.has(to));
    expect(broken).toEqual([]);
  });

  it("reaches every service and project from the nav", () => {
    for (const service of services) expect(navTargets).toContain(paths.service(service.slug));
    for (const project of projects) expect(navTargets).toContain(paths.project(project.slug));
  });

  it("gives every service a unique slug, since each becomes a URL", () => {
    const slugs = services.map((s) => s.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});
