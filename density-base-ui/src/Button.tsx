import * as React from "react";
import { Button as BaseButton } from "@base-ui/react/button";
import type { ButtonProps as BaseButtonProps } from "@base-ui/react/button";

export type ButtonHierarchy = "primary" | "secondary";
export type ButtonPresentation = "button";

export type ButtonProps = BaseButtonProps & {
  "density-hierarchy"?: ButtonHierarchy;
  "density-presentation"?: ButtonPresentation;
};

export const Button = React.forwardRef<
  React.ComponentRef<typeof BaseButton>,
  ButtonProps
>((props, ref) => {
  const {
    "density-hierarchy": hierarchy = "secondary",
    "density-presentation": presentation = "button",
    ...buttonProps
  } = props;

  return (
    <BaseButton
      ref={ref}
      data-dn-hierarchy={hierarchy}
      data-dn-presentation={presentation}
      {...buttonProps}
    />
  );
});

Button.displayName = "Button";
