import { Reveal } from "@components/motion/Reveal";
import type { CaseFeature } from "@/content/case-studies";
import { cn } from "@/lib/utils";

type FeatureRowProps = {
  feature: CaseFeature;
  /** The screenshot to show, if the feature has one. */
  image?: string;
  index: number;
};

/** One feature: its screenshot on one side and what it does on the other, alternating sides down the page. */
export const FeatureRow = ({ feature, image, index }: FeatureRowProps) => {
  const flipped = index % 2 === 1;
  return (
    <li
      className={cn(
        "grid items-center gap-x-14 gap-y-6",
        flipped ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]" : "lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]",
      )}
    >
      {image && (
        <Reveal from={flipped ? "right" : "left"} className={cn("min-w-0", flipped && "lg:order-2")}>
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-white shadow-[0_40px_100px_-40px_rgb(0_0_0/0.9)]">
            <img src={image} alt={feature.title} loading="lazy" className="block aspect-[16/10] w-full object-cover object-left-top" />
          </div>
        </Reveal>
      )}
      <div className={cn("flex flex-col gap-3", !image && "lg:col-span-2")}>
        <span className="font-mono text-[13px] text-primary-on-dark">{String(index + 1).padStart(2, "0")}</span>
        <h3 className="text-[clamp(1.5rem,2.4vw,2rem)] font-medium leading-tight tracking-[-0.03em] text-white">{feature.title}</h3>
        <p className="max-w-[46ch] text-lg leading-relaxed text-white/70">{feature.detail}</p>
      </div>
    </li>
  );
};
