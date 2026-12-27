# Sample content

Everything on the site that is not real yet. Each item here carries a `sample` note in
`frontend/src/content/` and shows the Sample pill wherever it appears. Replace an item by
deleting its note and its line below, in the same commit.

`frontend/src/content/content.test.ts` fails when the two disagree: a sample item missing from
this list, or a line here for an item that is no longer sample.

## Sample items

### Home page copy (`content/company.ts`)

Draft wording from the hero prototype. Replace with copy RadCrew has approved, then delete the
notes.

- **Hero copy**: "Software at rocket speed." and the lines around it.
- **Crew and agents copy**: "Our crew sets the course. AI agents fly it.", the four steps, and
  "Ship the first version fast. Keep it climbing."

### About page (`content/company.ts`, `content/crew.ts`)

The Radical Crew story and values are drafted around the name. Each crew profile is drafted from
what RadCrew shared and the member's public GitHub; every member confirms their own wording.
Other engineers are added only once they agree to be listed.

- **About story**: the headline, the two story paragraphs and the four values.
- **Rad Code profile**
- **javsper profile**
- **mobuild4u profile**

### Estimator (`content/estimator.ts`)

- **Estimate next steps**: what the estimator promises happens after a brief is sent.

### Service pages (`content/service-pages.ts`)

Drafted "What you get" lists and questions, one set per service. The stack and the linked
projects on each page are taken from real project data and are not sample.

- **AI products and agentic systems page**
- **Web platforms page**
- **iOS and Android apps page**
- **Blockchain and smart contracts page**
- **Code and architecture audits page**
- **Stalled project recovery page**
- **Mentoring and technical leadership page**

### Projects (`content/projects.ts`)

- **Meridian**: copy drafted from the fleet-ops-platform repository. Needs confirmed wording,
  screenshots, and the client's permission to be named. Not shown on the Work wall until it has
  screenshots.

### Case studies (`content/case-studies.ts`)

Written from each project's repository README, so the facts are real, but the wording is ours
and needs RadCrew's review. No figure appears that the project has not measured; Meridian's
fleet size is the design target stated in its README.

- **Real Estate Consultant case study**
- **CryptoPets case study**
- **Forgeng case study**
- **Meridian case study**

### Journal posts (`content/journal.ts`)

Drafts written to show the layout. Replace with posts RadCrew publishes, or remove.

- **Retrieval is not a vector database problem**
- **What a contract audit actually catches**
- **The cost of a cold start**

### Open roles (`content/careers.ts`)

Sample roles, pay and requirements. Replace with real openings, or show "no open roles".

- **Senior Smart Contract Engineer (Solidity)**
- **Solana Engineer (Rust)**
- **AI Engineer, LLM Systems**
- **Senior Full-Stack Engineer (TypeScript)**
- **Platform Engineer (Kubernetes)**

### Benefits (`content/careers.ts`)

Not commitments RadCrew has made. Replace with the real list.

- **Remote work, flexible hours**
- **Hardware budget**
- **Learning budget**
- **Paid time off**
- **Conference travel**
- **Long-term engagements**

### Testimonials (`content/testimonials.ts`)

Invented quotes from companies that do not exist, with stock photos. Never rendered: the
Testimonials section shows only `clientTestimonials` in `content/proof.ts`. Delete them, their
photos in `assets/testimonials/`, and the chatbot's `testimonial` document in
`backend/app/chatbot/knowledge/site_content.py` once real quotes arrive.

- **Dana Whitfield**
- **Amos Reyes**
- **Priya Raman**
- **Tomas Lindqvist**
- **Grace Okonjo**
- **Ben Kovak**

## Real only, never sample

These stay empty rather than hold invented content: `reviewProfile`, `proofStats` and
`clientTestimonials` in `content/proof.ts`. The test rejects a sample note on any of them.

## Waiting on RadCrew

Inputs that are not content items yet:

- The booking link (Cal.com or Calendly). Set `bookingUrl` in `content/contact.ts` and the
  contact page offers "Book a call" on its own.
- Links for the Healthcare, Data Management and Cybersecurity projects.
- Which engineers besides the core crew may be listed, and with what details.
