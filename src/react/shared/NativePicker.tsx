import * as React from "react";
import type {
  DensityAppearance,
  DensityEmphasis,
  DensitySize,
} from "../../core/index";
import { Field, type FieldOrientation } from "../components/Field/Field";
import { InputFrame } from "./InputFrame";

export type NativePickerProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "children" | "type" | "size" | "value" | "defaultValue" | "onChange"
> & {
  value: string;
  onValueChange: (value: string) => void;
  label?: React.ReactNode;
  hint?: React.ReactNode;
  errorMessage?: React.ReactNode;
  fieldOrientation?: FieldOrientation;
  appearance?: DensityAppearance;
  emphasis?: DensityEmphasis;
  size?: DensitySize;
  childrenStart?: React.ReactNode;
  childrenEnd?: React.ReactNode;
};

type NativePickerControlProps = Omit<
  NativePickerProps,
  "label" | "hint" | "errorMessage" | "fieldOrientation"
> & { inputType: "date" | "time" };

const NativePickerControl = React.forwardRef<
  HTMLInputElement,
  NativePickerControlProps
>(function NativePickerControl(
  {
    inputType,
    value,
    onValueChange,
    appearance,
    emphasis,
    size,
    childrenStart,
    childrenEnd,
    ...inputProps
  },
  ref,
) {
  return (
    <InputFrame
      appearance={appearance}
      emphasis={emphasis}
      size={size}
      childrenStart={childrenStart}
      childrenEnd={childrenEnd}
    >
      <input
        {...inputProps}
        ref={ref}
        type={inputType}
        value={value}
        onChange={(event) => onValueChange(event.currentTarget.value)}
      />
    </InputFrame>
  );
});

export const NativePicker = React.forwardRef<
  HTMLInputElement,
  NativePickerProps & { inputType: "date" | "time" }
>(function NativePicker(
  { label, hint, errorMessage, fieldOrientation, ...inputProps },
  ref,
) {
  const input = <NativePickerControl ref={ref} {...inputProps} />;

  if (label == null && hint == null && errorMessage == null) return input;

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
