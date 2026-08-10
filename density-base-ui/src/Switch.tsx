import * as React from "react";
import { Switch as BaseSwitch } from "@base-ui/react/switch";
import type {
  DensityEmphasis,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";
import { Field, type FieldOrientation } from "./Field";

export type SwitchEmphasis = DensityEmphasis;
export type SwitchPresentation = Extract<DensityPresentation, "button">;
export type SwitchSize = DensitySize;

export type SwitchProps = React.ComponentPropsWithoutRef<
  typeof BaseSwitch.Root
> & {
  label?: React.ReactNode;
  hint?: React.ReactNode;
  fieldOrientation?: FieldOrientation;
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
    hint,
    fieldOrientation,
    thumb,
    "density-emphasis": emphasis = "secondary",
    "density-presentation": presentation = "button",
    "density-size": size = "md",
    ...rootProps
  } = props;

  const switchControl = (
    <BaseSwitch.Root
      ref={ref}
      data-dn-emphasis={emphasis}
      data-dn-presentation={presentation}
      data-dn-size={size}
      {...rootProps}
    >
      <BaseSwitch.Thumb>{thumb}</BaseSwitch.Thumb>
      {children}
    </BaseSwitch.Root>
  );

  if (label == null && hint == null) {
    return switchControl;
  }

  return (
    <Field label={label} hint={hint} orientation={fieldOrientation}>
      {switchControl}
    </Field>
  );
});

Switch.displayName = "Switch";
