import * as React from "react";
import { Button as BaseButton } from "@base-ui/react/button";
import type { ButtonProps as BaseButtonProps } from "@base-ui/react/button";

export type ButtonProps = BaseButtonProps;

export const Button = React.forwardRef<React.ComponentRef<typeof BaseButton>, ButtonProps>((props, ref) => {
  return <BaseButton ref={ref} {...props} />;
});

Button.displayName = "Button";
