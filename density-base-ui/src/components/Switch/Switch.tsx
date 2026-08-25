import * as React from "react";
import { Switch as BaseSwitch } from "@base-ui/react/switch";
import type { DensityEmphasis, DensitySize } from "density-css/contract";
import { Field, type FieldOrientation } from "../Field/Field";
import "./Switch.css";

export type SwitchEmphasis = DensityEmphasis;
export type SwitchSize = DensitySize;

export type SwitchProps = React.ComponentPropsWithoutRef<
  typeof BaseSwitch.Root
> & {
  label?: React.ReactNode;
  hint?: React.ReactNode;
  errorMessage?: React.ReactNode;
  fieldOrientation?: FieldOrientation;
  emphasis?: SwitchEmphasis;
  size?: SwitchSize;
};

export const Switch = React.forwardRef<
  React.ComponentRef<typeof BaseSwitch.Root>,
  SwitchProps
>((props, ref) => {
  const {
    children,
    label,
    hint,
    errorMessage,
    fieldOrientation,
    emphasis,
    size,
    className,
    ...rootProps
  } = props;
  const rootClassName = ["dn-base-ui-switch", className]
    .filter(Boolean)
    .join(" ");

  const switchControl = (
    <BaseSwitch.Root
      ref={ref}
      className={rootClassName}
      data-dn-emphasis={emphasis}
      data-dn-size={size}
      {...rootProps}
    >
      <span
        aria-hidden
        className="dn-base-ui-switch-track"
        data-dn-radius="full"
      >
        <BaseSwitch.Thumb
          className="dn-base-ui-switch-thumb"
          data-dn-radius="full"
          data-dn-shadow="2xs"
        />
      </span>
      {children == null ? null : (
        <span className="dn-base-ui-switch-label">{children}</span>
      )}
    </BaseSwitch.Root>
  );

  if (label == null && hint == null && errorMessage == null) {
    return switchControl;
  }

  return (
    <Field
      label={label}
      hint={hint}
      errorMessage={errorMessage}
      orientation={fieldOrientation}
    >
      {switchControl}
    </Field>
  );
});

Switch.displayName = "Switch";
