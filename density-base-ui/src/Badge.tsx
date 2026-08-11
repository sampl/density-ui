import * as React from "react";
import type { DensityEmphasis, DensitySize } from "density-css/contract";

export type BadgeEmphasis = DensityEmphasis;
export type BadgeSize = DensitySize;

export type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  emphasis?: BadgeEmphasis;
  size?: BadgeSize;
};

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  function Badge(
    { children, emphasis = "secondary", size = "sm", ...badgeProps },
    ref,
  ) {
    return (
      <span
        ref={ref}
        data-dn-emphasis={emphasis}
        data-dn-presentation="badge"
        data-dn-size={size}
        {...badgeProps}
      >
        {children}
      </span>
    );
  },
);

Badge.displayName = "Badge";
