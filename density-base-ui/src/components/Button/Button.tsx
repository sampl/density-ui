import * as React from "react";
import { Button as BaseButton } from "@base-ui/react/button";
import type { ButtonProps as BaseButtonProps } from "@base-ui/react/button";
import type {
  DensityColor,
  DensityEmphasis,
  DensityHoverVisibility,
  DensityRadius,
  DensityPadding,
  DensitySize,
} from "density-css/contract";
import "./Button.css";

export type ButtonEmphasis = DensityEmphasis;
export type ButtonColor = DensityColor;
export type ButtonRadius = DensityRadius;
export type ButtonSize = DensitySize;
export type ButtonHoverVisibility = DensityHoverVisibility;
export type ButtonPadding = DensityPadding;

export type ButtonProps = BaseButtonProps & {
  color?: ButtonColor;
  emphasis?: ButtonEmphasis;
  size?: ButtonSize;
  selected?: boolean;
  radius?: ButtonRadius;
  square?: boolean;
  padding?: ButtonPadding;
  hoverVisibility?: ButtonHoverVisibility;
};

export const Button = React.forwardRef<
  React.ComponentRef<typeof BaseButton>,
  ButtonProps
>((props, ref) => {
  const {
    color,
    emphasis,
    size,
    selected = false,
    radius = "sm",
    square = false,
    padding = true,
    hoverVisibility = "always",
    style,
    className,
    type,
    nativeButton = true,
    ...buttonProps
  } = props;

  const shapeStyle: React.CSSProperties = {
    ...(square
      ? {
          aspectRatio: "1 / 1",
          padding: 0,
          width: "var(--dn-size-current-height)",
        }
      : null),
  };
  const buttonStyle: ButtonProps["style"] = square
    ? typeof style === "function"
      ? (state) => ({ ...style(state), ...shapeStyle })
      : { ...style, ...shapeStyle }
    : style;

  return (
    <BaseButton
      ref={ref}
      className={["dn-base-ui-button", className].filter(Boolean).join(" ")}
      data-dn-color={color}
      data-dn-emphasis={emphasis}
      data-dn-clickable=""
      data-dn-radius={radius}
      data-dn-size={size}
      data-dn-padding={padding ? undefined : "false"}
      data-selected={selected ? "" : undefined}
      data-dn-reveal-target={
        hoverVisibility === "always" ? undefined : hoverVisibility
      }
      nativeButton={nativeButton}
      style={buttonStyle}
      type={nativeButton ? (type ?? "button") : type}
      {...buttonProps}
    />
  );
});

Button.displayName = "Button";
