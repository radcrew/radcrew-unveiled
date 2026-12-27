import { Star } from "lucide-react";
import { reviewProfile } from "@/content/proof";

/**
 * The public review rating under the hero buttons, linking to the profile it
 * comes from. Nothing renders until `reviewProfile` is filled in with a real
 * profile; while developing, an outline marks where it will sit.
 */
export const ReviewBadge = () => {
  if (!reviewProfile) {
    return import.meta.env.DEV ? (
      <p className="m-0 self-start rounded-lg border border-dashed border-white/25 px-3.5 py-2 text-sm text-white/60">
        Review badge: add a real profile as <code className="font-mono text-[13px]">reviewProfile</code> in content/proof.ts
      </p>
    ) : null;
  }

  const { platform, rating, reviewCount, url } = reviewProfile;
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className="glass inline-flex items-center gap-3 self-start rounded-full px-4 py-2.5 text-sm transition-colors hover:bg-white/[0.12]"
    >
      <span className="flex gap-0.5" aria-hidden="true">
        {Array.from({ length: 5 }, (_, index) => (
          <Star
            key={index}
            className={`h-4 w-4 ${index < Math.round(rating) ? "fill-[#F2C97D] text-[#F2C97D]" : "text-white/30"}`}
          />
        ))}
      </span>
      <span>
        <span className="font-medium">{rating.toFixed(1)}</span> on {platform}
        <span className="text-white/60"> · {reviewCount} reviews</span>
      </span>
    </a>
  );
};
