import * as React from "react";
import type { DensityPresentation, DensitySize } from "density-css/contract";

export type TextareaPresentation = Extract<DensityPresentation, "input">;
export type TextareaSize = DensitySize;

export type TextareaProps =
  React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
    "density-presentation"?: TextareaPresentation;
    "density-size"?: TextareaSize;
  };

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (props, ref) => {
    const {
      "density-presentation": presentation = "input",
      "density-size": size = "md",
      ...textareaProps
    } = props;

    return (
      <textarea
        ref={ref}
        data-dn-presentation={presentation}
        data-dn-size={size}
        {...textareaProps}
      />
    );
  },
);

Textarea.displayName = "Textarea";
