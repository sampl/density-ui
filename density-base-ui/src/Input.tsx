import * as React from "react";
import { Input as BaseInput } from "@base-ui/react/input";
import type { InputProps as BaseInputProps } from "@base-ui/react/input";
import type {
  DensityEmphasis,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";
import { Field, type FieldOrientation } from "./Field";

export type InputEmphasis = DensityEmphasis;
export type InputPresentation = Extract<DensityPresentation, "input">;
export type InputSize = DensitySize;

export type InputProps = BaseInputProps & {
  label?: React.ReactNode;
  hint?: React.ReactNode;
  fieldOrientation?: FieldOrientation;
  "density-emphasis"?: InputEmphasis;
  "density-presentation"?: InputPresentation;
  "density-size"?: InputSize;
};

export const Input = React.forwardRef<
  React.ComponentRef<typeof BaseInput>,
  InputProps
>((props, ref) => {
  const {
    label,
    hint,
    fieldOrientation,
    "density-emphasis": emphasis = "primary",
    "density-presentation": presentation = "input",
    "density-size": size = "md",
    ...inputProps
  } = props;

  const input = (
    <BaseInput
      ref={ref}
      data-dn-emphasis={emphasis}
      data-dn-presentation={presentation}
      data-dn-size={size}
      {...inputProps}
    />
  );

  if (label == null && hint == null) {
    return input;
  }

  return (
    <Field label={label} hint={hint} orientation={fieldOrientation}>
      {input}
    </Field>
  );
});

Input.displayName = "Input";
