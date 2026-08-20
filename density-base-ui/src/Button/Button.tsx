import * as React from "react";
import { Button as BaseButton } from "@base-ui/react/button";
import type { ButtonProps as BaseButtonProps } from "@base-ui/react/button";
import type {
  DensityEmphasis,
  DensityHoverVisibility,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";

export type ButtonEmphasis = DensityEmphasis;
export type ButtonPresentation = Extract<DensityPresentation, "button">;
export type ButtonSize = DensitySize;
export type ButtonHoverVisibility = DensityHoverVisibility;

export type ButtonProps = BaseButtonProps & {
  emphasis?: ButtonEmphasis;
  presentation?: ButtonPresentation;
  size?: ButtonSize;
  selected?: boolean;
  destructive?: boolean;
  rounded?: boolean;
  square?: boolean;
  hoverVisibility?: ButtonHoverVisibility;
};

export const Button = React.forwardRef<
  React.ComponentRef<typeof BaseButton>,
  ButtonProps
>((props, ref) => {
  const {
    emphasis,
    presentation: presentation = "button",
    size,
    selected = false,
    destructive = false,
    rounded = false,
    square = false,
    hoverVisibility = "always",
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
      data-dn-destructive={destructive ? "" : undefined}
      data-selected={selected ? "" : undefined}
      data-dn-reveal-target={
        hoverVisibility === "always" ? undefined : hoverVisibility
      }
      style={buttonStyle}
      {...buttonProps}
    />
  );
});

Button.displayName = "Button";
