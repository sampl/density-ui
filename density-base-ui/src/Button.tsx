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
  rounded?: boolean;
  square?: boolean;
};

export const Button = React.forwardRef<
  React.ComponentRef<typeof BaseButton>,
  ButtonProps
>((props, ref) => {
  const {
    "density-emphasis": emphasis = "secondary",
    "density-presentation": presentation = "button",
    "density-size": size = "md",
    rounded = false,
    square = false,
    style,
    ...buttonProps
  } = props;

  const shapeStyle: React.CSSProperties = {
    ...(rounded ? { borderRadius: 9999 } : null),
    ...(square ? { aspectRatio: "1 / 1", padding: 0 } : null),
  };
  const buttonStyle: ButtonProps["style"] =
    rounded || square
      ? typeof style === "function"
        ? (state) => ({ ...style(state), ...shapeStyle })
        : { ...style, ...shapeStyle }
      : style;

  return (
    <BaseButton
      ref={ref}
      data-dn-emphasis={emphasis}
      data-dn-presentation={presentation}
      data-dn-size={size}
      style={buttonStyle}
      {...buttonProps}
    />
  );
});

Button.displayName = "Button";
