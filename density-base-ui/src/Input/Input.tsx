import * as React from "react";
import { Input as BaseInput } from "@base-ui/react/input";
import type { InputProps as BaseInputProps } from "@base-ui/react/input";
import type {
  DensityEmphasis,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";
import { Field, type FieldOrientation } from "../Field/Field";

export type InputEmphasis = DensityEmphasis;
export type InputPresentation = Extract<DensityPresentation, "input">;
export type InputSize = DensitySize;

export type InputProps = Omit<BaseInputProps, "size"> & {
  label?: React.ReactNode;
  hint?: React.ReactNode;
  errorMessage?: React.ReactNode;
  fieldOrientation?: FieldOrientation;
  emphasis?: InputEmphasis;
  presentation?: InputPresentation;
  size?: InputSize;
};

export const Input = React.forwardRef<
  React.ComponentRef<typeof BaseInput>,
  InputProps
>((props, ref) => {
  const {
    label,
    hint,
    errorMessage,
    fieldOrientation,
    emphasis,
    presentation: presentation = "input",
    size,
    ...inputProps
  } = props;

  const input = (
    <BaseInput
      ref={ref}
      data-dn-emphasis={emphasis}
      data-dn-presentation={presentation}
      data-dn-radius="sm"
      data-dn-size={size}
      {...inputProps}
    />
  );

  if (label == null && hint == null && errorMessage == null) {
    return input;
  }

  return (
    <Field
      label={label}
      hint={hint}
      errorMessage={errorMessage}
      orientation={fieldOrientation}
    >
      {input}
    </Field>
  );
});

Input.displayName = "Input";
