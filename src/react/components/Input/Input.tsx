import * as React from "react";
import { Input as BaseInput } from "@base-ui/react/input";
import type { InputProps as BaseInputProps } from "@base-ui/react/input";
import type {
  DensityAppearance,
  DensityEmphasis,
  DensitySize,
} from "../../../core/index";
import { Field, type FieldOrientation } from "../Field/Field";
import { InputFrame } from "../../shared/InputFrame";
import "./Input.css";

export type InputEmphasis = DensityEmphasis;
export type InputSize = DensitySize;

export type InputProps = Omit<BaseInputProps, "size"> & {
  label?: React.ReactNode;
  hint?: React.ReactNode;
  errorMessage?: React.ReactNode;
  fieldOrientation?: FieldOrientation;
  appearance?: DensityAppearance;
  emphasis?: InputEmphasis;
  size?: InputSize;
  childrenStart?: React.ReactNode;
  childrenEnd?: React.ReactNode;
};

type InputControlProps = Omit<
  InputProps,
  "label" | "hint" | "errorMessage" | "fieldOrientation"
>;

const InputControl = React.forwardRef<
  React.ComponentRef<typeof BaseInput>,
  InputControlProps
>((props, ref) => {
  const {
    childrenStart,
    childrenEnd,
    appearance,
    emphasis,
    size,
    className,
    ...inputProps
  } = props;
  // Keep the editable node mounted when a conditional adornment disappears.
  const usesFrame = "childrenStart" in props || "childrenEnd" in props;

  const input = (
    <BaseInput
      ref={ref}
      className={["dn-base-ui-input", className].filter(Boolean).join(" ")}
      data-dn-appearance={usesFrame ? undefined : appearance}
      data-dn-emphasis={usesFrame ? undefined : emphasis}
      data-dn-typable={usesFrame ? undefined : ""}
      data-dn-radius={usesFrame ? undefined : "sm"}
      data-dn-size={usesFrame ? undefined : size}
      {...inputProps}
    />
  );

  if (!usesFrame) {
    return input;
  }

  return (
    <InputFrame
      childrenStart={childrenStart}
      childrenEnd={childrenEnd}
      appearance={appearance}
      emphasis={emphasis}
      size={size}
    >
      {input}
    </InputFrame>
  );
});

export const Input = React.forwardRef<
  React.ComponentRef<typeof BaseInput>,
  InputProps
>((props, ref) => {
  const { label, hint, errorMessage, fieldOrientation, ...inputProps } = props;
  const input = <InputControl ref={ref} {...inputProps} />;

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
