import * as React from "react";
import { Toggle as BaseToggle } from "@base-ui/react/toggle";
import type { ToggleProps as BaseToggleProps } from "@base-ui/react/toggle";
import type {
  DensityEmphasis,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";

export type ToggleEmphasis = DensityEmphasis;
export type TogglePresentation = Extract<DensityPresentation, "button">;
export type ToggleSize = DensitySize;

export type ToggleProps<Value extends string = string> =
  BaseToggleProps<Value> & {
    emphasis?: ToggleEmphasis;
    presentation?: TogglePresentation;
    size?: ToggleSize;
  };

export const Toggle = React.forwardRef<HTMLButtonElement, ToggleProps>(
  (props, ref) => {
    const {
      emphasis,
      presentation: presentation = "button",
      size,
      ...toggleProps
    } = props;

    return (
      <BaseToggle
        ref={ref}
        data-dn-emphasis={emphasis}
        data-dn-presentation={presentation}
        data-dn-size={size}
        {...toggleProps}
      />
    );
  },
);

Toggle.displayName = "Toggle";
