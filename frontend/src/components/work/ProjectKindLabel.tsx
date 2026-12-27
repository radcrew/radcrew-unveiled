import { PROJECT_KIND_LABELS, type ProjectKind } from "@/content/projects";
import { cn } from "@/lib/utils";

const kindStyles: Record<ProjectKind, string> = {
  product: "border-primary-on-dark/40 bg-primary-on-dark/15 text-white",
  client: "border-violet-300/40 bg-violet-300/10 text-violet-100",
};

/** Whether the project is our own product or built for a client. */
export const ProjectKindLabel = ({ kind }: { kind: ProjectKind }) => (
  <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold tracking-wide", kindStyles[kind])}>
    {PROJECT_KIND_LABELS[kind]}
  </span>
);
