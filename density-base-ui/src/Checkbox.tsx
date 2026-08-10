import * as React from "react";
import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import type {
  DensityEmphasis,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";
import { Field, type FieldOrientation } from "./Field";

export type CheckboxEmphasis = DensityEmphasis;
export type CheckboxPresentation = Extract<DensityPresentation, "button">;
export type CheckboxSize = DensitySize;

export type CheckboxProps = React.ComponentPropsWithoutRef<
  typeof BaseCheckbox.Root
> & {
  label?: React.ReactNode;
  hint?: React.ReactNode;
  fieldOrientation?: FieldOrientation;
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
    hint,
    fieldOrientation,
    indicator = "✓",
    "density-emphasis": emphasis = "secondary",
    "density-presentation": presentation = "button",
    "density-size": size = "md",
    ...rootProps
  } = props;

  const checkbox = (
    <BaseCheckbox.Root
      ref={ref}
      data-dn-emphasis={emphasis}
      data-dn-presentation={presentation}
      data-dn-size={size}
      {...rootProps}
    >
      <BaseCheckbox.Indicator>{indicator}</BaseCheckbox.Indicator>
      {children}
    </BaseCheckbox.Root>
  );

  if (label == null && hint == null) {
    return checkbox;
  }

  return (
    <Field label={label} hint={hint} orientation={fieldOrientation}>
      {checkbox}
    </Field>
  );
});

Checkbox.displayName = "Checkbox";
