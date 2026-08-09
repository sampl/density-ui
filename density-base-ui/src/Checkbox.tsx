import * as React from "react";
import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import type {
  DensityEmphasis,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";

export type CheckboxEmphasis = DensityEmphasis;
export type CheckboxPresentation = Extract<DensityPresentation, "button">;
export type CheckboxSize = DensitySize;

export type CheckboxProps = React.ComponentPropsWithoutRef<
  typeof BaseCheckbox.Root
> & {
  label?: React.ReactNode;
  indicator?: React.ReactNode;
  "density-emphasis"?: CheckboxEmphasis;
  "density-presentation"?: CheckboxPresentation;
  "density-size"?: CheckboxSize;
};

export const Checkbox = React.forwardRef<
  React.ComponentRef<typeof BaseCheckbox.Root>,
  CheckboxProps
>((props, ref) => {
  const {
    children,
    label,
    indicator = "✓",
    "density-emphasis": emphasis = "secondary",
    "density-presentation": presentation = "button",
    "density-size": size = "md",
    ...rootProps
  } = props;

  return (
    <BaseCheckbox.Root
      ref={ref}
      data-dn-emphasis={emphasis}
      data-dn-presentation={presentation}
      data-dn-size={size}
      {...rootProps}
    >
      <BaseCheckbox.Indicator>{indicator}</BaseCheckbox.Indicator>
      {children ?? label}
    </BaseCheckbox.Root>
  );
});

Checkbox.displayName = "Checkbox";
