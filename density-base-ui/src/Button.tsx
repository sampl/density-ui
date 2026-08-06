import * as React from "react";
import { Button as BaseButton } from "@base-ui/react/button";
import type { ButtonProps as BaseButtonProps } from "@base-ui/react/button";
import type {
  DensityEmphasis,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";

export type ButtonEmphasis = DensityEmphasis;
export type ButtonPresentation = Extract<DensityPresentation, "button">;
export type ButtonSize = DensitySize;

export type ButtonProps = BaseButtonProps & {
  "density-emphasis"?: ButtonEmphasis;
  "density-presentation"?: ButtonPresentation;
  "density-size"?: ButtonSize;
};

export const Button = React.forwardRef<
  React.ComponentRef<typeof BaseButton>,
  ButtonProps
>((props, ref) => {
  const {
    "density-emphasis": emphasis = "secondary",
    "density-presentation": presentation = "button",
    "density-size": size = "md",
    ...buttonProps
  } = props;

  return (
    <BaseButton
      ref={ref}
      data-dn-emphasis={emphasis}
      data-dn-presentation={presentation}
      data-dn-size={size}
      {...buttonProps}
    />
  );
});

Button.displayName = "Button";
