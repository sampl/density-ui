import * as React from "react";
import type { ButtonProps as BaseButtonProps } from "@base-ui/react/button";
import type {
  DensityColor,
  DensityEmphasis,
  DensityHoverVisibility,
  DensityRadius,
  DensitySize,
} from "density-css/contract";
import { Button } from "../Button/Button";
import { X } from "./X";

export type CloseColor = DensityColor;
export type CloseEmphasis = DensityEmphasis;
export type CloseHoverVisibility = DensityHoverVisibility;
export type CloseRadius = DensityRadius;
export type CloseSize = DensitySize;

export type CloseProps = Omit<BaseButtonProps, "children"> & {
  color?: CloseColor;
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
    ...buttonProps
  } = props;

  return (
    <Button
      ref={ref}
      aria-label={ariaLabel}
      radius={radius}
      square
      {...buttonProps}
    >
      <X />
    </Button>
  );
});

Close.displayName = "Close";
