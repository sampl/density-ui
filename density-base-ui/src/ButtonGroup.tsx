import * as React from "react";
import type { DensitySize } from "density-css/contract";

export type ButtonGroupSize = DensitySize;

export type ButtonGroupProps = React.HTMLAttributes<HTMLDivElement> & {
  "density-size"?: ButtonGroupSize;
};

export const ButtonGroup = React.forwardRef<HTMLDivElement, ButtonGroupProps>(
  (props, ref) => {
    const {
      "density-size": size = "md",
      role = "group",
      ...groupProps
    } = props;

    return <div ref={ref} role={role} data-dn-size={size} {...groupProps} />;
  },
);

ButtonGroup.displayName = "ButtonGroup";
