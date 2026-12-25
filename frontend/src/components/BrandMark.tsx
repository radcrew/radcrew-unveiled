type BrandMarkProps = {
  className?: string;
  /** Fill for the accent square; cobalt on white, the lighter cobalt on graphite. */
  accentClassName?: string;
};

/** The RadCrew mark: a rounded square in the current text colour with an accent corner. */
export const BrandMark = ({ className = "", accentClassName = "fill-primary" }: BrandMarkProps) => (
  <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true" className={className}>
    <rect width="22" height="22" rx="5" className="fill-current" />
    <rect x="11" y="11" width="11" height="11" rx="2.5" className={accentClassName} />
  </svg>
);
