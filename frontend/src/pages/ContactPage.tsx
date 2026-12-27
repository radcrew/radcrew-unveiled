import { ContactSection } from "@components/home/sections/ContactSection";

/** The contact form on a page of its own, which every "Book a free call" link leads to. */
export const ContactPage = () => (
  <main className="min-h-[100dvh] bg-background pt-[var(--site-header-height)]">
    <h1 className="sr-only">Contact RadCrew</h1>
    <ContactSection />
  </main>
);
