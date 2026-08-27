import * as React from "react";
import { Input as BaseInput } from "@base-ui/react/input";
import type { InputProps as BaseInputProps } from "@base-ui/react/input";
import type {
  DensityEmphasis,
  DensityPadding,
  DensitySize,
} from "density-css/contract";
import { Field, type FieldOrientation } from "../Field/Field";
import "./Input.css";

export type InputEmphasis = DensityEmphasis;
export type InputSize = DensitySize;
export type InputPadding = DensityPadding;

export type InputProps = Omit<BaseInputProps, "size"> & {
  label?: React.ReactNode;
  hint?: React.ReactNode;
  errorMessage?: React.ReactNode;
  fieldOrientation?: FieldOrientation;
  emphasis?: InputEmphasis;
  size?: InputSize;
  padding?: InputPadding;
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
    size,
    padding = true,
    className,
    ...inputProps
  } = props;

  const input = (
    <BaseInput
      ref={ref}
      className={["dn-base-ui-input", className].filter(Boolean).join(" ")}
      data-dn-emphasis={emphasis}
      data-dn-typable=""
      data-dn-radius="sm"
      data-dn-size={size}
      data-dn-padding={padding ? undefined : "false"}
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
