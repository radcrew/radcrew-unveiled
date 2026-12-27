/**
 * Invented client quotes, kept only to show the Testimonials layout. They name companies and people
 * who do not exist; publishing them as real would be a fake endorsement, so the section renders
 * `clientTestimonials` from `proof.ts` instead, which holds real, permitted quotes or nothing.
 *
 * The chatbot's knowledge base (`backend/app/chatbot/knowledge/site_content.py`) mirrors these in
 * its `testimonial` document. Replace both together.
 *
 * The photos are Unsplash stock portraits of models, not the people quoted. Each file in
 * `assets/testimonials/` is named by its Unsplash photo id (https://images.unsplash.com/photo-<id>).
 * Unsplash's license does not cover a recognisable person's likeness, so a model's face beside a
 * quote reads as their endorsement; delete them with the quotes.
 */

import photoDana from "@/assets/testimonials/unsplash-1573497019940.webp";
import photoAmos from "@/assets/testimonials/unsplash-1507003211169.webp";
import photoPriya from "@/assets/testimonials/unsplash-1607746882042.webp";
import photoTomas from "@/assets/testimonials/unsplash-1560250097.webp";
import photoGrace from "@/assets/testimonials/unsplash-1611432579699.webp";
import photoBen from "@/assets/testimonials/unsplash-1500648767791.webp";
import { asSample } from "./sample";

export type Testimonial = {
  quote: string;
  clientName: string;
  clientRole: string;
  clientCompany: string;
  /** A photo of the person quoted. Without one their initials are shown. */
  photo?: string;
  /** The client's logo. Without one the company name is shown. */
  logo?: string;
};

export const sampleTestimonials = asSample<Testimonial>("Invented quote from a company that does not exist, with a stock photo.", [

  {
    quote:
      "They rebuilt our ingestion pipeline in six weeks and it has not paged us since. The handover documentation was better than what we write internally.",
    clientName: "Dana Whitfield",
    photo: photoDana,
    clientRole: "VP Engineering",
    clientCompany: "Northwind Capital",
  },
  {
    quote:
      "We came in expecting a contractor and got a team that pushed back on our architecture. The pushback was right, and it saved us a rewrite.",
    clientName: "Amos Reyes",
    photo: photoAmos,
    clientRole: "CTO",
    clientCompany: "Vireo Labs",
  },
  {
    quote:
      "The contract audit caught two issues our previous firm signed off on. That alone paid for the engagement several times over.",
    clientName: "Priya Raman",
    photo: photoPriya,
    clientRole: "Head of Protocol",
    clientCompany: "Cobalt Exchange",
  },
  {
    quote:
      "Most agencies disappear after launch. Ours stayed through two scaling events and a migration nobody enjoyed.",
    clientName: "Tomas Lindqvist",
    photo: photoTomas,
    clientRole: "Founder",
    clientCompany: "Meridian Freight",
  },
  {
    quote:
      "They shipped a working retrieval prototype in nine days, then spent the next month telling us which parts of it we did not need.",
    clientName: "Grace Okonjo",
    photo: photoGrace,
    clientRole: "Director of Product",
    clientCompany: "Anvil Analytics",
  },
  {
    quote:
      "Direct access to the people writing the code, every day. After three agencies, that was the difference.",
    clientName: "Ben Kovak",
    photo: photoBen,
    clientRole: "COO",
    clientCompany: "Torchlight",
  },
]);
