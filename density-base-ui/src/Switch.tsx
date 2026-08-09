import * as React from "react";
import { Switch as BaseSwitch } from "@base-ui/react/switch";
import type {
  DensityEmphasis,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";

export type SwitchEmphasis = DensityEmphasis;
export type SwitchPresentation = Extract<DensityPresentation, "button">;
export type SwitchSize = DensitySize;

export type SwitchProps = React.ComponentPropsWithoutRef<
  typeof BaseSwitch.Root
> & {
  label?: React.ReactNode;
  thumb?: React.ReactNode;
  "density-emphasis"?: SwitchEmphasis;
  "density-presentation"?: SwitchPresentation;
  "density-size"?: SwitchSize;
};

export const Switch = React.forwardRef<
  React.ComponentRef<typeof BaseSwitch.Root>,
  SwitchProps
>((props, ref) => {
  const {
    children,
    label,
    thumb,
    "density-emphasis": emphasis = "secondary",
    "density-presentation": presentation = "button",
    "density-size": size = "md",
    ...rootProps
  } = props;

  return (
    <BaseSwitch.Root
      ref={ref}
      data-dn-emphasis={emphasis}
      data-dn-presentation={presentation}
      data-dn-size={size}
      {...rootProps}
    >
      <BaseSwitch.Thumb>{thumb}</BaseSwitch.Thumb>
      {children ?? label}
    </BaseSwitch.Root>
  );
});

Switch.displayName = "Switch";
