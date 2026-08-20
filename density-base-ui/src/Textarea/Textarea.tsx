import * as React from "react";
import type {
  DensityEmphasis,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";
import { Field, type FieldOrientation } from "../Field/Field";

export type TextareaEmphasis = DensityEmphasis;
export type TextareaPresentation = Extract<DensityPresentation, "input">;
export type TextareaSize = DensitySize;

export type TextareaProps =
  React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
    label?: React.ReactNode;
    hint?: React.ReactNode;
    errorMessage?: React.ReactNode;
    fieldOrientation?: FieldOrientation;
    emphasis?: TextareaEmphasis;
    presentation?: TextareaPresentation;
    size?: TextareaSize;
  };

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (props, ref) => {
    const {
      label,
      hint,
      errorMessage,
      fieldOrientation,
      emphasis,
      presentation: presentation = "input",
      size,
      ...textareaProps
    } = props;

    const textarea = (
      <textarea
        ref={ref}
        data-dn-emphasis={emphasis}
        data-dn-presentation={presentation}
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
