import logo from "@/assets/brand/radcrew-logo.png";

/**
 * The RadCrew logo on a white round badge. The logo's navy strokes disappear on
 * the dark nav and footer, so the badge keeps it the same on every background.
 * Decorative: every use sits next to the "RadCrew" wordmark.
 */
export const BrandMark = () => (
  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white shadow-[0_1px_3px_rgb(10_11_13/0.12)] ring-1 ring-black/5">
    <img src={logo} alt="" width={30} height={30} className="h-[30px] w-[30px]" />
  </span>
);
