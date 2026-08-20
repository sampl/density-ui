import type {
  DensityEmphasis,
  DensityHoverVisibility,
  DensitySize,
} from "density-css/contract";
import * as React from "react";

export type LabelEmphasis = Extract<
  DensityEmphasis,
  "primary" | "secondary" | "ghost-secondary" | "ghost-tertiary"
>;
export type LabelHoverVisibility = DensityHoverVisibility;

export type LabelProps = Omit<React.HTMLAttributes<HTMLElement>, "title"> & {
  as?: React.ElementType;
  emphasis?: LabelEmphasis;
  size?: DensitySize;
  title?: boolean;
  hoverVisibility?: LabelHoverVisibility;
};

export const Label = React.forwardRef<HTMLElement, LabelProps>(function Label(
  { as, emphasis, size, title = false, hoverVisibility = "always", ...props },
  ref,
) {
  const Component = (as ?? "span") as React.ElementType;

  return (
    <Component
      {...props}
      ref={ref}
      data-dn-presentation="label"
      data-dn-emphasis={emphasis}
      data-dn-size={size}
      data-dn-label-title={title ? "" : undefined}
      data-dn-reveal-target={
        hoverVisibility === "always" ? undefined : hoverVisibility
      }
    />
  );
});

Label.displayName = "Label";
