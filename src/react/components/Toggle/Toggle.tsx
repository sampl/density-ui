import * as React from "react";
import { Toggle as BaseToggle } from "@base-ui/react/toggle";
import type { ToggleProps as BaseToggleProps } from "@base-ui/react/toggle";
import type {
  DensityAppearance,
  DensityEmphasis,
  DensityPadding,
  DensitySize,
} from "../../../core/index";
import "./Toggle.css";

export type ToggleAppearance = DensityAppearance;
export type ToggleEmphasis = DensityEmphasis;
export type ToggleSize = DensitySize;
export type TogglePadding = DensityPadding;

export type ToggleProps<Value extends string = string> =
  BaseToggleProps<Value> & {
    appearance?: ToggleAppearance;
    emphasis?: ToggleEmphasis;
    size?: ToggleSize;
    padding?: TogglePadding;
  };

export const Toggle = React.forwardRef<HTMLButtonElement, ToggleProps>(
  (props, ref) => {
    const {
      appearance,
      emphasis,
      size,
      padding = true,
      className,
      ...toggleProps
    } = props;

    return (
      <BaseToggle
        ref={ref}
        className={
          className ? `dn-base-ui-toggle ${className}` : "dn-base-ui-toggle"
        }
        data-dn-appearance={appearance}
        data-dn-emphasis={emphasis}
        data-dn-clickable=""
        data-dn-radius="sm"
        data-dn-size={size}
        data-dn-padding={padding ? undefined : "false"}
        {...toggleProps}
      />
    );
  },
);

Toggle.displayName = "Toggle";
