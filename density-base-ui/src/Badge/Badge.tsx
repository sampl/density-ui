import * as React from "react";
import type {
  DensityEmphasis,
  DensityHoverVisibility,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";

export type BadgeEmphasis = DensityEmphasis;
export type BadgePresentation = Extract<DensityPresentation, "pill">;
export type BadgeSize = DensitySize;
export type BadgeHoverVisibility = DensityHoverVisibility;

export type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  emphasis?: BadgeEmphasis;
  presentation?: BadgePresentation;
  size?: BadgeSize;
  hoverVisibility?: BadgeHoverVisibility;
};

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  function Badge(
    {
      children,
      emphasis,
      presentation = "pill",
      size,
      hoverVisibility = "always",
      ...badgeProps
    },
    ref,
  ) {
    return (
      <span
        ref={ref}
        data-dn-emphasis={emphasis}
        data-dn-presentation={presentation}
        data-dn-radius="full"
        data-dn-size={size}
        data-dn-reveal-target={
          hoverVisibility === "always" ? undefined : hoverVisibility
        }
        {...badgeProps}
      >
        {children}
      </span>
    );
  },
);

Badge.displayName = "Badge";
