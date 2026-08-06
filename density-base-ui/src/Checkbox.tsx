import * as React from "react";
import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import type {
  DensityEmphasis,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";

export type CheckboxRootEmphasis = DensityEmphasis;
export type CheckboxRootPresentation = Extract<DensityPresentation, "button">;
export type CheckboxRootSize = DensitySize;
export type CheckboxRootProps = React.ComponentPropsWithoutRef<
  typeof BaseCheckbox.Root
> & {
  "density-emphasis"?: CheckboxRootEmphasis;
  "density-presentation"?: CheckboxRootPresentation;
  "density-size"?: CheckboxRootSize;
};
export type CheckboxIndicatorProps = React.ComponentPropsWithoutRef<
  typeof BaseCheckbox.Indicator
>;

const CheckboxRoot = React.forwardRef<
  React.ComponentRef<typeof BaseCheckbox.Root>,
  CheckboxRootProps
>((props, ref) => {
  const {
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
    />
  );
});

const CheckboxIndicator = React.forwardRef<
  React.ComponentRef<typeof BaseCheckbox.Indicator>,
  CheckboxIndicatorProps
>((props, ref) => {
  return <BaseCheckbox.Indicator ref={ref} {...props} />;
});

CheckboxRoot.displayName = "Checkbox.Root";
CheckboxIndicator.displayName = "Checkbox.Indicator";

export const Checkbox = {
  Root: CheckboxRoot,
  Indicator: CheckboxIndicator,
};
