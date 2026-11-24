import * as React from "react";
import { Button as BaseButton } from "@base-ui/react/button";
import type { ButtonProps as BaseButtonProps } from "@base-ui/react/button";
import type {
  DensityAppearance,
  DensityColor,
  DensityEmphasis,
  DensityHoverVisibility,
  DensityRadius,
  DensityPadding,
  DensitySize,
} from "../../../core/index";
import "../../shared/icons/supporting-icons.css";
import "./Button.css";
import { Spinner } from "../Spinner/Spinner";
import { ChevronRight } from "../../shared/icons/ChevronRight";

export type ButtonAppearance = DensityAppearance;
export type ButtonEmphasis = DensityEmphasis;
export type ButtonColor = DensityColor;
export type ButtonRadius = DensityRadius;
export type ButtonSize = DensitySize;
export type ButtonHoverVisibility = DensityHoverVisibility;
export type ButtonPadding = DensityPadding;

export type ButtonProps = BaseButtonProps & {
  appearance?: ButtonAppearance;
  color?: ButtonColor;
  emphasis?: ButtonEmphasis;
  size?: ButtonSize;
  selected?: boolean;
  working?: boolean;
  showChevron?: boolean;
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
    appearance,
    color,
    emphasis,
    size,
    selected = false,
    working = false,
    showChevron = false,
    disabled,
    children,
    "aria-busy": ariaBusy,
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
          width: padding ? "var(--dn-size-current-height)" : "max-content",
        }
      : null),
  };
  // Let unpadded squares fit the actual icon, avatar, or working spinner.
  const unpaddedHeight: React.CSSProperties =
    square && !padding ? { height: "auto" } : {};
  const buttonStyle: ButtonProps["style"] = square
    ? typeof style === "function"
      ? (state) => ({ ...unpaddedHeight, ...style(state), ...shapeStyle })
      : { ...unpaddedHeight, ...style, ...shapeStyle }
    : style;

  return (
    <BaseButton
      ref={ref}
      className={["dn-base-ui-button", className].filter(Boolean).join(" ")}
      data-dn-appearance={appearance}
      data-dn-color={color}
      data-dn-emphasis={emphasis}
      data-dn-clickable=""
      data-dn-radius={radius}
      data-dn-size={size}
      data-dn-padding={padding ? undefined : "false"}
      data-dn-button-square={square ? "" : undefined}
      data-selected={selected ? "" : undefined}
      data-dn-reveal-target={
        hoverVisibility === "always" ? undefined : hoverVisibility
      }
      nativeButton={nativeButton}
      style={buttonStyle}
      type={nativeButton ? (type ?? "button") : type}
      {...buttonProps}
      disabled={disabled || working}
      aria-busy={working ? true : ariaBusy}
    >
      {working && <Spinner emphasis="tertiary" />}
      {working && square ? (
        // Keep the original accessible name while the spinner occupies the square.
        <span className="dn-base-ui-button-working-content">{children}</span>
      ) : (
        children
      )}
      {showChevron && !(working && square) && (
        <ChevronRight className="dn-base-ui-button-chevron dn-supporting-icon dn-indicator-sm" />
      )}
    </BaseButton>
  );
});

Button.displayName = "Button";
