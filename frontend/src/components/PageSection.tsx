import type { ReactNode } from "react";

type PageSectionProps = {
  /** The section's heading, set small beside the content on wide screens. */
  title: string;
  /** Shown beside the heading, such as a Sample pill. */
  aside?: ReactNode;
  children: ReactNode;
};

/** A section of an inner page: its heading in a narrow column, the content beside it. */
export const PageSection = ({ title, aside, children }: PageSectionProps) => {
  const id = `section-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  return (
    <section aria-labelledby={id} className="container-site grid gap-x-10 gap-y-8 border-t border-border py-20 [header+&]:border-t-0 lg:grid-cols-[260px_minmax(0,1fr)]">
      <div className="flex flex-col items-start gap-3">
        <h2 id={id} className="eyebrow pt-1">
          {title}
        </h2>
        {aside}
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
};
