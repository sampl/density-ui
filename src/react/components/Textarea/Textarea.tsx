import * as React from "react";
import type {
  DensityAppearance,
  DensityEmphasis,
  DensitySize,
} from "../../../core/index";
import { Field, type FieldOrientation } from "../Field/Field";
import "./Textarea.css";

export type TextareaEmphasis = DensityEmphasis;
export type TextareaSize = DensitySize;

export type TextareaProps =
  React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
    label?: React.ReactNode;
    hint?: React.ReactNode;
    errorMessage?: React.ReactNode;
    fieldOrientation?: FieldOrientation;
    appearance?: DensityAppearance;
    emphasis?: TextareaEmphasis;
    size?: TextareaSize;
  };

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (props, ref) => {
    const {
      label,
      hint,
      errorMessage,
      fieldOrientation,
      appearance,
      emphasis,
      size,
      className,
      ...textareaProps
    } = props;

    const textarea = (
      <textarea
        ref={ref}
        className={["dn-base-ui-textarea", className].filter(Boolean).join(" ")}
        data-dn-appearance={appearance}
        data-dn-emphasis={emphasis}
        data-dn-typable=""
        data-dn-radius="sm"
        data-dn-size={size}
        {...textareaProps}
      />
    );

    if (label == null && hint == null && errorMessage == null) {
      return textarea;
    }

    return (
      <Field
        label={label}
        hint={hint}
        errorMessage={errorMessage}
        orientation={fieldOrientation}
      >
        {textarea}
      </Field>
    );
  },
);

Textarea.displayName = "Textarea";
