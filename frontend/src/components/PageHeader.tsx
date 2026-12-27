import type { ReactNode } from "react";
import { Reveal } from "@components/motion/Reveal";

type PageHeaderProps = {
  /** A short line above the title: a section name, labels, a back link. */
  eyebrow?: ReactNode;
  title: ReactNode;
  lede?: ReactNode;
  children?: ReactNode;
};

/** The top of every inner page, clearing the fixed nav, with the page's only `h1`. */
export const PageHeader = ({ eyebrow, title, lede, children }: PageHeaderProps) => (
  <header className="container-site flex flex-col gap-6 border-b border-border pb-14 pt-[calc(var(--site-header-height)+4rem)]">
    {eyebrow && <div className="flex flex-wrap items-center gap-3 text-sm font-medium text-white/70">{eyebrow}</div>}
    <h1 className="max-w-[20ch] text-[clamp(2.75rem,6vw,5.5rem)] font-medium leading-[0.98] tracking-[-0.045em] text-white">{title}</h1>
    {lede && (
      <Reveal delay={0.1}>
        <div className="max-w-[60ch] text-xl leading-relaxed text-muted-foreground">{lede}</div>
      </Reveal>
    )}
    {children}
  </header>
);
