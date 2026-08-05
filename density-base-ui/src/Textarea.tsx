import * as React from "react";

export type TextareaPresentation = "input";

export type TextareaProps =
  React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
    "density-presentation"?: TextareaPresentation;
  };

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (props, ref) => {
    const { "density-presentation": presentation = "input", ...textareaProps } =
      props;

    return (
      <textarea
        ref={ref}
        data-dn-presentation={presentation}
        {...textareaProps}
      />
    );
  },
);

Textarea.displayName = "Textarea";
