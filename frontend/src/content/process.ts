/** The ways to engage with RadCrew, and the phases every engagement goes through. */
export const engagementModels = [
  {
    title: "Product team",
    description: "A complete senior team owns the product from architecture to launch.",
    detail: "From a 3-month MVP to a multi-year product.",
  },
  {
    title: "Fixed-scope project",
    description: "A defined deliverable, such as an MVP or a security review, at a fixed price.",
    detail: "Priced up front once Discover has set the scope.",
  },
  {
    title: "Team extension",
    description: "Senior engineers join your team, your standups and your review process.",
    detail: "The engineers you meet on the first call are the ones who join.",
  },
] as const;

export const phases = [
  { title: "Discover", description: "Architecture review, constraints and a scoped estimate." },
  { title: "Build", description: "Weekly working demos, with tests written alongside the code." },
  { title: "Ship", description: "Production deploy, runbooks, monitoring and alerts." },
  { title: "Partner", description: "We stay on to scale the product and the team." },
] as const;
