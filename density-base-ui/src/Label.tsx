import type { DensityEmphasis, DensitySize } from "density-css/contract";
import * as React from "react";

export type LabelEmphasis = Extract<
  DensityEmphasis,
  "primary" | "secondary" | "ghost-secondary" | "ghost-tertiary"
>;

export type LabelProps = Omit<React.HTMLAttributes<HTMLElement>, "title"> & {
  as?: React.ElementType;
  emphasis?: LabelEmphasis;
  size?: DensitySize;
  title?: boolean;
};

export const Label = React.forwardRef<HTMLElement, LabelProps>(function Label(
  { as, emphasis, size, title = false, ...props },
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
    />
  );
});

Label.displayName = "Label";
