import * as React from "react";
import type {
  DensityColor,
  DensityAppearance,
  DensityEmphasis,
  DensityHoverVisibility,
  DensitySize,
} from "../../../core/index";
import "../../shared/icons/supporting-icons.css";
import "./Badge.css";
import { Close } from "../Close/Close";

export type BadgeEmphasis = DensityEmphasis;
export type BadgeColor = DensityColor;
export type BadgeSize = DensitySize;
export type BadgeHoverVisibility = DensityHoverVisibility;

export type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  childrenStart?: React.ReactNode;
  childrenEnd?: React.ReactNode;
  color?: BadgeColor;
  appearance?: DensityAppearance;
  emphasis?: BadgeEmphasis;
  size?: BadgeSize;
  hoverVisibility?: BadgeHoverVisibility;
  dismissable?: boolean;
  onDismiss?: () => void;
};

function hasContent(content: React.ReactNode): boolean {
  if (Array.isArray(content)) return content.some(hasContent);
  return content != null && typeof content !== "boolean" && content !== "";
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  function Badge(
    {
      children,
      childrenStart,
      childrenEnd,
      color,
      appearance,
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
    const hasStart = hasContent(childrenStart);
    const hasEnd = hasContent(childrenEnd);
    const iconOnly =
      !hasContent(children) && hasStart !== hasEnd && !dismissable;

    return (
      <span
        ref={ref}
        className={["dn-base-ui-badge", className].filter(Boolean).join(" ")}
        data-dn-color={color}
        data-dn-semantic-surface=""
        data-dn-appearance={appearance}
        data-dn-emphasis={emphasis}
        data-dn-radius="full"
        data-dn-size={size}
        data-dn-icon-only={iconOnly ? "" : undefined}
        data-dn-reveal-target={
          hoverVisibility === "always" ? undefined : hoverVisibility
        }
        {...badgeProps}
      >
        {hasStart ? (
          <span className="dn-base-ui-badge-start dn-supporting-icon-slot">
            {childrenStart}
          </span>
        ) : null}
        {children}
        {hasEnd ? (
          <span className="dn-base-ui-badge-end dn-supporting-icon-slot">
            {childrenEnd}
          </span>
        ) : null}
        {dismissable ? (
          <Close
            className="dn-base-ui-badge-dismiss"
            appearance="ghost"
            emphasis="primary"
            onClick={onDismiss}
            size="xs"
          />
        ) : null}
      </span>
    );
  },
);

Badge.displayName = "Badge";
