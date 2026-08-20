import * as React from "react";
import { Button, type ButtonProps } from "../Button/Button";
import { X } from "./X";

export type CloseProps = Omit<ButtonProps, "children" | "square">;

export const Close = React.forwardRef<
  React.ComponentRef<typeof Button>,
  CloseProps
>((props, ref) => {
  const {
    "aria-label": ariaLabel = "Close",
    rounded = true,
    ...buttonProps
  } = props;

  return (
    <Button
      ref={ref}
      aria-label={ariaLabel}
      rounded={rounded}
      square
      {...buttonProps}
    >
      <X />
    </Button>
  );
});

Close.displayName = "Close";
