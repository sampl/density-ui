import * as React from "react";
import { Switch as BaseSwitch } from "@base-ui/react/switch";
import type {
  DensityEmphasis,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";

export type SwitchRootEmphasis = DensityEmphasis;
export type SwitchRootPresentation = Extract<DensityPresentation, "button">;
export type SwitchRootSize = DensitySize;
export type SwitchRootProps = React.ComponentPropsWithoutRef<
  typeof BaseSwitch.Root
> & {
  "density-emphasis"?: SwitchRootEmphasis;
  "density-presentation"?: SwitchRootPresentation;
  "density-size"?: SwitchRootSize;
};
export type SwitchThumbProps = React.ComponentPropsWithoutRef<
  typeof BaseSwitch.Thumb
>;

const SwitchRoot = React.forwardRef<
  React.ComponentRef<typeof BaseSwitch.Root>,
  SwitchRootProps
>((props, ref) => {
  const {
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
    />
  );
});

const SwitchThumb = React.forwardRef<
  React.ComponentRef<typeof BaseSwitch.Thumb>,
  SwitchThumbProps
>((props, ref) => {
  return <BaseSwitch.Thumb ref={ref} {...props} />;
});

SwitchRoot.displayName = "Switch.Root";
SwitchThumb.displayName = "Switch.Thumb";

export const Switch = {
  Root: SwitchRoot,
  Thumb: SwitchThumb,
};
