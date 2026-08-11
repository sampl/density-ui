import * as React from "react";
import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import type { DensityEmphasis, DensitySize } from "density-css/contract";
import { Field, type FieldOrientation } from "./Field";
import "./Checkbox.css";

export type CheckboxEmphasis = DensityEmphasis;
export type CheckboxSize = DensitySize;

export type CheckboxProps = React.ComponentPropsWithoutRef<
  typeof BaseCheckbox.Root
> & {
  label?: React.ReactNode;
  hint?: React.ReactNode;
  fieldOrientation?: FieldOrientation;
  indicator?: React.ReactNode;
  "density-emphasis"?: CheckboxEmphasis;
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
    "density-size": size = "md",
    className,
    ...rootProps
  } = props;
  const rootClassName = ["dn-base-ui-checkbox", className]
    .filter(Boolean)
    .join(" ");

  const checkbox = (
    <BaseCheckbox.Root
      ref={ref}
      className={rootClassName}
      data-dn-emphasis={emphasis}
      data-dn-size={size}
      {...rootProps}
    >
      <span aria-hidden className="dn-base-ui-checkbox-control">
        <BaseCheckbox.Indicator className="dn-base-ui-checkbox-indicator">
          {indicator}
        </BaseCheckbox.Indicator>
      </span>
      {children ? (
        <span data-dn-presentation="label">{children}</span>
      ) : null}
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
