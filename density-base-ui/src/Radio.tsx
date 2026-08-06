import * as React from "react";
import { Radio as BaseRadio } from "@base-ui/react/radio";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import type {
  DensityEmphasis,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";

export type RadioRootEmphasis = DensityEmphasis;
export type RadioRootPresentation = Extract<DensityPresentation, "button">;
export type RadioRootSize = DensitySize;
export type RadioGroupProps = React.ComponentPropsWithoutRef<
  typeof BaseRadioGroup
>;
export type RadioRootProps = React.ComponentPropsWithoutRef<
  typeof BaseRadio.Root
> & {
  "density-emphasis"?: RadioRootEmphasis;
  "density-presentation"?: RadioRootPresentation;
  "density-size"?: RadioRootSize;
};
export type RadioIndicatorProps = React.ComponentPropsWithoutRef<
  typeof BaseRadio.Indicator
>;

const RadioGroup = React.forwardRef<
  React.ComponentRef<typeof BaseRadioGroup>,
  RadioGroupProps
>((props, ref) => {
  return <BaseRadioGroup ref={ref} {...props} />;
});

const RadioRoot = React.forwardRef<
  React.ComponentRef<typeof BaseRadio.Root>,
  RadioRootProps
>((props, ref) => {
  const {
    "density-emphasis": emphasis = "secondary",
    "density-presentation": presentation = "button",
    "density-size": size = "md",
    ...rootProps
  } = props;

  return (
    <BaseRadio.Root
      ref={ref}
      data-dn-emphasis={emphasis}
      data-dn-presentation={presentation}
      data-dn-size={size}
      {...rootProps}
    />
  );
});

const RadioIndicator = React.forwardRef<
  React.ComponentRef<typeof BaseRadio.Indicator>,
  RadioIndicatorProps
>((props, ref) => {
  return <BaseRadio.Indicator ref={ref} {...props} />;
});

RadioGroup.displayName = "Radio.Group";
RadioRoot.displayName = "Radio.Root";
RadioIndicator.displayName = "Radio.Indicator";

export const Radio = {
  Group: RadioGroup,
  Root: RadioRoot,
  Indicator: RadioIndicator,
};
