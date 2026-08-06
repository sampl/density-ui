import * as React from "react";
import { Button as BaseButton } from "@base-ui/react/button";
import type { ButtonProps as BaseButtonProps } from "@base-ui/react/button";
import type {
  DensityHierarchy,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";

export type ButtonHierarchy = DensityHierarchy;
export type ButtonPresentation = Extract<DensityPresentation, "button">;
export type ButtonSize = DensitySize;

export type ButtonProps = BaseButtonProps & {
  "density-hierarchy"?: ButtonHierarchy;
  "density-presentation"?: ButtonPresentation;
  "density-size"?: ButtonSize;
};

export const Button = React.forwardRef<
  React.ComponentRef<typeof BaseButton>,
  ButtonProps
>((props, ref) => {
  const {
    "density-hierarchy": hierarchy = "secondary",
    "density-presentation": presentation = "button",
    "density-size": size = "md",
    ...buttonProps
  } = props;

  return (
    <BaseButton
      ref={ref}
      data-dn-hierarchy={hierarchy}
      data-dn-presentation={presentation}
      data-dn-size={size}
      {...buttonProps}
    />
  );
});

Button.displayName = "Button";
