import { projects, type ProjectKind } from "./projects";
import { serviceGroups } from "./services";

/**
 * Every page of the site and the links to it. The nav's menus, the mobile menu
 * and the footer all read from here, and `site-map.test.ts` checks that every
 * internal link resolves to a page that exists.
 */
export const paths = {
  home: "/",
  services: "/services",
  service: (slug: string) => `/services/${slug}`,
  work: "/work",
  project: (slug: string) => `/work/${slug}`,
  about: "/about",
  careers: "/careers",
  journal: "/journal",
  contact: "/contact",
  estimate: "/estimate",
} as const;

export type MenuLink = { label: string; to: string; description?: string };
export type MenuColumn = { title: string; links: MenuLink[] };

/**
 * A top-level nav item. With `columns` it opens a menu panel, and `overview`
 * names the panel's link to `to`; without columns it is a plain link.
 */
export type NavEntry = { label: string; to: string; overview?: string; columns?: MenuColumn[] };

const projectColumn = (title: string, kind: ProjectKind): MenuColumn => ({
  title,
  links: projects
    .filter((project) => project.kind === kind)
    .map((project) => ({ label: project.title, to: paths.project(project.slug), description: project.category })),
});

const serviceColumns: MenuColumn[] = serviceGroups.map((group) => ({
  title: group.label,
  links: group.services.map((service) => ({
    label: service.title,
    to: paths.service(service.slug),
    description: service.summary,
  })),
}));

const companyLinks: MenuLink[] = [
  { label: "About RadCrew", to: paths.about, description: "Who we are and how we work" },
  { label: "Careers", to: paths.careers, description: "Join the crew" },
  { label: "Insights", to: paths.journal, description: "Notes from the work" },
  { label: "Get an estimate", to: paths.estimate, description: "Five questions, an engineer replies" },
  { label: "Contact", to: paths.contact, description: "Talk to an engineer" },
];

export const primaryNav: NavEntry[] = [
  { label: "Services", to: paths.services, overview: "All services", columns: serviceColumns },
  {
    label: "Work",
    to: paths.work,
    overview: "All work",
    columns: [projectColumn("Our products", "product"), projectColumn("Client projects", "client")],
  },
  { label: "Company", to: paths.about, columns: [{ title: "Company", links: companyLinks }] },
  { label: "Insights", to: paths.journal },
];

/** The nav's call to action, also shown at the foot of every menu panel. */
export const primaryCta = {
  label: "Book a free call",
  to: paths.contact,
  pitch: "Not sure where to start? Talk it through with the engineer who would lead it.",
} as const;

/** A footer link goes to a page of the site (`to`) or leaves it (`href`). */
export type FooterLink = { label: string; to: string } | { label: string; href: string };

export const footerColumns: { title: string; links: FooterLink[] }[] = [
  { title: "Services", links: serviceColumns.flatMap((column) => column.links) },
  {
    title: "Work",
    links: [
      ...projects.map((project) => ({ label: project.title, to: paths.project(project.slug) })),
      { label: "All work", to: paths.work },
    ],
  },
  { title: "Company", links: companyLinks },
  {
    title: "Follow",
    links: [
      { label: "GitHub", href: "https://github.com/radcrew" },
      { label: "Email", href: "mailto:code@radcrew.org" },
    ],
  },
];
