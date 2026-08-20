import * as React from "react";
import { Button as BaseButton } from "@base-ui/react/button";
import type { ButtonProps as BaseButtonProps } from "@base-ui/react/button";
import type {
  DensityEmphasis,
  DensityHoverVisibility,
  DensityRadius,
  DensitySize,
} from "density-css/contract";
import "./Button.css";

export type ButtonEmphasis = DensityEmphasis;
export type ButtonRadius = DensityRadius;
export type ButtonSize = DensitySize;
export type ButtonHoverVisibility = DensityHoverVisibility;

export type ButtonProps = BaseButtonProps & {
  emphasis?: ButtonEmphasis;
  size?: ButtonSize;
  selected?: boolean;
  destructive?: boolean;
  radius?: ButtonRadius;
  square?: boolean;
  hoverVisibility?: ButtonHoverVisibility;
};

export const Button = React.forwardRef<
  React.ComponentRef<typeof BaseButton>,
  ButtonProps
>((props, ref) => {
  const {
    emphasis,
    size,
    selected = false,
    destructive = false,
    radius = "sm",
    square = false,
    hoverVisibility = "always",
    style,
    className,
    ...buttonProps
  } = props;

  const shapeStyle: React.CSSProperties = {
    ...(square ? { aspectRatio: "1 / 1", padding: 0 } : null),
  };
  const buttonStyle: ButtonProps["style"] =
    square
      ? typeof style === "function"
        ? (state) => ({ ...style(state), ...shapeStyle })
        : { ...style, ...shapeStyle }
      : style;

  return (
    <BaseButton
      ref={ref}
      className={["dn-base-ui-button", className].filter(Boolean).join(" ")}
      data-dn-emphasis={emphasis}
      data-dn-clickable=""
      data-dn-radius={radius}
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
