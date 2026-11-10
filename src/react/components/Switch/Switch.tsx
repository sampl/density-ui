import * as React from "react";
import { Switch as BaseSwitch } from "@base-ui/react/switch";
import type {
  DensityAppearance,
  DensityEmphasis,
  DensityRadius,
  DensitySize,
} from "../../../core/index";
import { Field, type FieldOrientation } from "../Field/Field";
import "./Switch.css";

export type SwitchEmphasis = DensityEmphasis;
export type SwitchSize = DensitySize;
export type SwitchRadius = DensityRadius;

export type SwitchProps = React.ComponentPropsWithoutRef<
  typeof BaseSwitch.Root
> & {
  label?: React.ReactNode;
  hint?: React.ReactNode;
  errorMessage?: React.ReactNode;
  fieldOrientation?: FieldOrientation;
  appearance?: DensityAppearance;
  emphasis?: SwitchEmphasis;
  size?: SwitchSize;
  radius?: SwitchRadius;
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
    appearance,
    emphasis,
    size,
    radius = "full",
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
      data-dn-appearance={appearance}
      data-dn-emphasis={emphasis}
      data-dn-size={size}
      {...rootProps}
    >
      <span
        aria-hidden
        className="dn-base-ui-switch-track"
        data-dn-radius={radius}
        style={
          {
            "--dn-switch-radius":
              radius === "none" ? "0px" : `var(--dn-radius-${radius})`,
          } as React.CSSProperties
        }
      >
        <BaseSwitch.Thumb
          className="dn-base-ui-switch-thumb"
          data-dn-radius={radius}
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
