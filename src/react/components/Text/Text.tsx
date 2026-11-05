import type {
  DensityEmphasis,
  DensityHoverVisibility,
  DensitySize,
} from "../../../core/index";
import * as React from "react";
import "./Text.css";

export type TextEmphasis = Extract<
  DensityEmphasis,
  "primary" | "secondary" | "ghost-secondary" | "ghost-tertiary"
>;
export type TextHoverVisibility = DensityHoverVisibility;

export type TextProps = Omit<React.HTMLAttributes<HTMLElement>, "title"> & {
  as?: React.ElementType;
  emphasis?: TextEmphasis;
  size?: DensitySize;
  title?: boolean;
  hoverVisibility?: TextHoverVisibility;
};

export const Text = React.forwardRef<HTMLElement, TextProps>(function Text(
  { as, emphasis, size, title = false, hoverVisibility = "always", ...props },
  ref,
) {
  const Component = (as ?? "span") as React.ElementType;

  return (
    <Component
      {...props}
      ref={ref}
      className={
        props.className
          ? `dn-base-ui-text ${props.className}`
          : "dn-base-ui-text"
      }
      data-dn-emphasis={emphasis}
      data-dn-size={size}
      data-dn-text-title={title ? "" : undefined}
      data-dn-reveal-target={
        hoverVisibility === "always" ? undefined : hoverVisibility
      }
    />
  );
});

Text.displayName = "Text";
