import * as React from "react";
import type { ButtonProps as BaseButtonProps } from "@base-ui/react/button";
import type {
  DensityAppearance,
  DensityEmphasis,
  DensityHoverVisibility,
  DensityRadius,
  DensitySize,
} from "../../../core/index";
import { Button } from "../Button/Button";
import "../../shared/iconButtonContent.css";
import { X } from "./X";
import "./Close.css";

export type CloseEmphasis = DensityEmphasis;
export type CloseHoverVisibility = DensityHoverVisibility;
export type CloseRadius = DensityRadius;
export type CloseSize = DensitySize;

export type CloseProps = Omit<BaseButtonProps, "children" | "color"> & {
  appearance?: DensityAppearance;
  emphasis?: CloseEmphasis;
  hoverVisibility?: CloseHoverVisibility;
  radius?: CloseRadius;
  selected?: boolean;
  size?: CloseSize;
};

export const Close = React.forwardRef<
  React.ComponentRef<typeof Button>,
  CloseProps
>((props, ref) => {
  const {
    "aria-label": ariaLabel = "Close",
    radius = "full",
    className,
    ...buttonProps
  } = props;

  return (
    <Button
      ref={ref}
      aria-label={ariaLabel}
      className={["dn-base-ui-close", className].filter(Boolean).join(" ")}
      radius={radius}
      square
      {...buttonProps}
      padding={undefined}
      color={undefined}
    >
      <span className="dn-icon-button-content" aria-hidden="true">
        <X />
      </span>
    </Button>
  );
});

Close.displayName = "Close";
