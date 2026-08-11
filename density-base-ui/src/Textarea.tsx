import * as React from "react";
import type {
  DensityEmphasis,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";
import { Field, type FieldOrientation } from "./Field";

export type TextareaEmphasis = DensityEmphasis;
export type TextareaPresentation = Extract<DensityPresentation, "input">;
export type TextareaSize = DensitySize;

export type TextareaProps =
  React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
    label?: React.ReactNode;
    hint?: React.ReactNode;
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
      fieldOrientation,
      emphasis: emphasis = "primary",
      presentation: presentation = "input",
      size: size = "md",
      ...textareaProps
    } = props;

    const textarea = (
      <textarea
        ref={ref}
        data-dn-emphasis={emphasis}
        data-dn-presentation={presentation}
        data-dn-size={size}
        {...textareaProps}
      />
    );

    if (label == null && hint == null) {
      return textarea;
    }

    return (
      <Field label={label} hint={hint} orientation={fieldOrientation}>
        {textarea}
      </Field>
    );
  },
);

Textarea.displayName = "Textarea";
