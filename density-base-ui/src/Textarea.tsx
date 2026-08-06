import * as React from "react";
import type {
  DensityEmphasis,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";

export type TextareaEmphasis = DensityEmphasis;
export type TextareaPresentation = Extract<DensityPresentation, "input">;
export type TextareaSize = DensitySize;

export type TextareaProps =
  React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
    "density-emphasis"?: TextareaEmphasis;
    "density-presentation"?: TextareaPresentation;
    "density-size"?: TextareaSize;
  };

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (props, ref) => {
    const {
      "density-emphasis": emphasis = "primary",
      "density-presentation": presentation = "input",
      "density-size": size = "md",
      ...textareaProps
    } = props;

    return (
      <textarea
        ref={ref}
        data-dn-emphasis={emphasis}
        data-dn-presentation={presentation}
        data-dn-size={size}
        {...textareaProps}
      />
    );
  },
);

Textarea.displayName = "Textarea";
