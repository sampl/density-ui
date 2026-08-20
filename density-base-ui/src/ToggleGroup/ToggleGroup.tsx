import * as React from "react";
import { ToggleGroup as BaseToggleGroup } from "@base-ui/react/toggle-group";
import type { ToggleGroupProps as BaseToggleGroupProps } from "@base-ui/react/toggle-group";
import type { DensitySize } from "density-css/contract";
import "./ToggleGroup.css";

export type ToggleGroupSize = DensitySize;

export type ToggleGroupProps<Value extends string = string> =
  BaseToggleGroupProps<Value> & {
    size?: ToggleGroupSize;
  };

export const ToggleGroup = React.forwardRef<HTMLDivElement, ToggleGroupProps>(
  (props, ref) => {
    const {
      size,
      className,
      ...groupProps
    } = props;

    return (
      <BaseToggleGroup
        ref={ref}
        className={[
          "dn-base-ui-toggle-group",
          className,
        ].filter(Boolean).join(" ")}
        data-dn-size={size}
        {...groupProps}
      />
    );
  },
);

ToggleGroup.displayName = "ToggleGroup";
