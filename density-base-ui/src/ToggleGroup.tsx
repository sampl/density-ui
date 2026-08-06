import * as React from "react";
import { ToggleGroup as BaseToggleGroup } from "@base-ui/react/toggle-group";
import type { ToggleGroupProps as BaseToggleGroupProps } from "@base-ui/react/toggle-group";
import type { DensityPresentation, DensitySize } from "density-css/contract";

export type ToggleGroupPresentation = Extract<
  DensityPresentation,
  "button-group"
>;
export type ToggleGroupSize = DensitySize;

export type ToggleGroupProps<Value extends string = string> =
  BaseToggleGroupProps<Value> & {
    "density-presentation"?: ToggleGroupPresentation;
    "density-size"?: ToggleGroupSize;
  };

export const ToggleGroup = React.forwardRef<HTMLDivElement, ToggleGroupProps>(
  (props, ref) => {
    const {
      "density-presentation": presentation = "button-group",
      "density-size": size = "md",
      ...groupProps
    } = props;

    return (
      <BaseToggleGroup
        ref={ref}
        data-dn-presentation={presentation}
        data-dn-size={size}
        {...groupProps}
      />
    );
  },
);

ToggleGroup.displayName = "ToggleGroup";
