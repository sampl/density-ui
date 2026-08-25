import * as React from "react";
import type {
  DensityColor,
  DensityEmphasis,
  DensityHoverVisibility,
  DensitySize,
} from "density-css/contract";
import "./Badge.css";
import { Close } from "../Close/Close";

export type BadgeEmphasis = DensityEmphasis;
export type BadgeColor = DensityColor;
export type BadgeSize = DensitySize;
export type BadgeHoverVisibility = DensityHoverVisibility;

export type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  color?: BadgeColor;
  emphasis?: BadgeEmphasis;
  size?: BadgeSize;
  hoverVisibility?: BadgeHoverVisibility;
  dismissable?: boolean;
  onDismiss?: () => void;
};

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  function Badge(
    {
      children,
      color,
      emphasis,
      size,
      hoverVisibility = "always",
      dismissable = false,
      onDismiss,
      className,
      ...badgeProps
    },
    ref,
  ) {
    return (
      <span
        ref={ref}
        className={["dn-base-ui-badge", className].filter(Boolean).join(" ")}
        data-dn-color={color}
        data-dn-emphasis={emphasis}
        data-dn-radius="full"
        data-dn-size={size}
        data-dn-reveal-target={
          hoverVisibility === "always" ? undefined : hoverVisibility
        }
        {...badgeProps}
      >
        {children}
        {dismissable ? (
          <Close
            className="dn-base-ui-badge-dismiss"
            emphasis="ghost-primary"
            onClick={onDismiss}
            size="xs"
          />
        ) : null}
      </span>
    );
  },
);

Badge.displayName = "Badge";
