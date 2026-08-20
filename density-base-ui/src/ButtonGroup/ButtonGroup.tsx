import * as React from "react";
import type { DensitySize } from "density-css/contract";
import "./ButtonGroup.css";

export type ButtonGroupSize = DensitySize;

export type ButtonGroupProps = React.HTMLAttributes<HTMLDivElement> & {
  size?: ButtonGroupSize;
};

export const ButtonGroup = React.forwardRef<HTMLDivElement, ButtonGroupProps>(
  (props, ref) => {
    const {
      size,
      role = "group",
      className,
      ...groupProps
    } = props;

    return (
      <div
        ref={ref}
        className={["dn-base-ui-button-group", className]
          .filter(Boolean)
          .join(" ")}
        role={role}
        data-dn-size={size}
        {...groupProps}
      />
    );
  },
);

ButtonGroup.displayName = "ButtonGroup";
