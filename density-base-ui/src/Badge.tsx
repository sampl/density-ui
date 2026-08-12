import * as React from "react";
import type {
  DensityEmphasis,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";

export type BadgeEmphasis = DensityEmphasis;
export type BadgePresentation = Extract<DensityPresentation, "pill">;
export type BadgeSize = DensitySize;

export type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  emphasis?: BadgeEmphasis;
  presentation?: BadgePresentation;
  size?: BadgeSize;
};

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  function Badge(
    {
      children,
      emphasis = "secondary",
      presentation = "pill",
      size = "sm",
      ...badgeProps
    },
    ref,
  ) {
    return (
      <span
        ref={ref}
        data-dn-emphasis={emphasis}
        data-dn-presentation={presentation}
        data-dn-size={size}
        {...badgeProps}
      >
        {children}
      </span>
    );
  },
);

Badge.displayName = "Badge";
