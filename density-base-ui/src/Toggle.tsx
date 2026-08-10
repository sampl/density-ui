import * as React from "react";
import { Toggle as BaseToggle } from "@base-ui/react/toggle";
import type { ToggleProps as BaseToggleProps } from "@base-ui/react/toggle";
import type {
  DensityEmphasis,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";
import { Field, type FieldOrientation } from "./Field";

export type ToggleEmphasis = DensityEmphasis;
export type TogglePresentation = Extract<DensityPresentation, "button">;
export type ToggleSize = DensitySize;

export type ToggleProps<Value extends string = string> =
  BaseToggleProps<Value> & {
    label?: React.ReactNode;
    hint?: React.ReactNode;
    fieldOrientation?: FieldOrientation;
    "density-emphasis"?: ToggleEmphasis;
    "density-presentation"?: TogglePresentation;
    "density-size"?: ToggleSize;
  };

export const Toggle = React.forwardRef<HTMLButtonElement, ToggleProps>(
  (props, ref) => {
    const {
      label,
      hint,
      fieldOrientation,
      "density-emphasis": emphasis = "secondary",
      "density-presentation": presentation = "button",
      "density-size": size = "md",
      ...toggleProps
    } = props;

    const toggle = (
      <BaseToggle
        ref={ref}
        data-dn-emphasis={emphasis}
        data-dn-presentation={presentation}
        data-dn-size={size}
        {...toggleProps}
      />
    );

    if (label == null && hint == null) {
      return toggle;
    }

    return (
      <Field label={label} hint={hint} orientation={fieldOrientation}>
        {toggle}
      </Field>
    );
  },
);

Toggle.displayName = "Toggle";
