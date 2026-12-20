import { forwardRef } from "react";
import { LOGO_DARK, LOGO_GREEN, LOGO_VIEWBOX } from "./logoPaths";

/** The real Career Match lockup, in the kit's colours (or the reversed pair on Deep Evergreen). */
export const CareerMatchLogo = forwardRef(function CareerMatchLogo(
  { dark = "#173F35", green = "#2EBB68", className = "", label = "Career Match logo" },
  ref
) {
  return (
    <svg ref={ref} viewBox={LOGO_VIEWBOX} className={className} role="img" aria-label={label}>
      <path fill={dark} fillRule="evenodd" d={LOGO_DARK} />
      <path fill={green} fillRule="evenodd" d={LOGO_GREEN} />
    </svg>
  );
});
