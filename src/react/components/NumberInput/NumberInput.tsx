import * as React from "react";
import { NumberField } from "@base-ui/react/number-field";
import type {
  DensityAppearance,
  DensityEmphasis,
  DensitySize,
} from "../../../core/index";
import { InputFrame } from "../../shared/InputFrame";
import { Field, type FieldOrientation } from "../Field/Field";

export type NumberInputProps = React.AriaAttributes & {
  value: number | null;
  onValueChange: (value: number | null) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  name?: string;
  form?: string;
  id?: string;
  className?: string;
  placeholder?: string;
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

type NumberInputControlProps = Omit<
  NumberInputProps,
  "label" | "hint" | "errorMessage" | "fieldOrientation"
>;

const NumberInputControl = React.forwardRef<
  HTMLInputElement,
  NumberInputControlProps
>((props, ref) => {
  const {
    value,
    onValueChange,
    min,
    max,
    step,
    disabled,
    readOnly,
    required,
    name,
    form,
    id,
    appearance,
    emphasis,
    size,
    childrenStart,
    childrenEnd,
    ...inputProps
  } = props;

  return (
    <NumberField.Root
      id={id}
      value={value}
      onValueChange={(nextValue) => onValueChange(nextValue)}
      min={min}
      max={max}
      step={step}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      name={name}
      form={form}
    >
      <InputFrame
        childrenStart={childrenStart}
        childrenEnd={childrenEnd}
        appearance={appearance}
        emphasis={emphasis}
        size={size}
      >
        <NumberField.Input ref={ref} {...inputProps} />
      </InputFrame>
    </NumberField.Root>
  );
});

export const NumberInput = React.forwardRef<HTMLInputElement, NumberInputProps>(
  (props, ref) => {
    const { label, hint, errorMessage, fieldOrientation, ...inputProps } =
      props;
    const input = <NumberInputControl ref={ref} {...inputProps} />;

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
  },
);

NumberInput.displayName = "NumberInput";
