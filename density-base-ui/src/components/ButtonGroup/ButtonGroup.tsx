import * as React from "react";
import type { DensityColor, DensitySize } from "density-css/contract";
import "./ButtonGroup.css";

export type ButtonGroupColor = DensityColor;
export type ButtonGroupSize = DensitySize;

export type ButtonGroupProps = React.HTMLAttributes<HTMLDivElement> & {
  color?: ButtonGroupColor;
  size?: ButtonGroupSize;
};

export const ButtonGroup = React.forwardRef<HTMLDivElement, ButtonGroupProps>(
  (props, ref) => {
    const { color, size, role = "group", className, ...groupProps } = props;

    return (
      <div
        ref={ref}
        className={["dn-base-ui-button-group", className]
          .filter(Boolean)
          .join(" ")}
        role={role}
        data-dn-color={color}
        data-dn-size={size}
        {...groupProps}
      />
    );
  },
);

ButtonGroup.displayName = "ButtonGroup";
