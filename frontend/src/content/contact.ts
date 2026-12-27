import { paths } from "./site-map";

export const contactEmail = "code@radcrew.org";

/**
 * RadCrew's public scheduling page (Cal.com, Calendly or similar). It stays
 * undefined until RadCrew supplies one, and the contact page shows no booking
 * option until then rather than a link that goes nowhere.
 */
export const bookingUrl: string | undefined = undefined;

export type ContactRoute = { title: string; detail: string; action: string } & ({ to: string } | { href: string });

/** The ways to reach RadCrew, in the order the contact page offers them. */
export const contactRoutes: ContactRoute[] = [
  {
    title: "Get an estimate",
    detail: "Five short questions about your product. An engineer replies with a scoped estimate.",
    action: "Start the estimate",
    to: paths.estimate,
  },
  ...(bookingUrl
    ? [{ title: "Book a call", detail: "Pick a time that suits you for a free 30-minute call.", action: "Pick a time", href: bookingUrl }]
    : []),
  {
    title: "Send a message",
    detail: "Tell us about the project in your own words with the form below.",
    action: "Go to the form",
    to: `${paths.contact}#contact`,
  },
  {
    title: "Email us",
    detail: "Write to the crew directly. Every email is read by an engineer.",
    action: contactEmail,
    href: `mailto:${contactEmail}`,
  },
];
