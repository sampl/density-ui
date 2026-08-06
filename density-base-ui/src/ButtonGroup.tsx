import * as React from "react";
import type { DensityPresentation, DensitySize } from "density-css/contract";

export type ButtonGroupPresentation = Extract<
  DensityPresentation,
  "button-group"
>;
export type ButtonGroupSize = DensitySize;

export type ButtonGroupProps = React.HTMLAttributes<HTMLDivElement> & {
  "density-presentation"?: ButtonGroupPresentation;
  "density-size"?: ButtonGroupSize;
};

export const ButtonGroup = React.forwardRef<HTMLDivElement, ButtonGroupProps>(
  (props, ref) => {
    const {
      "density-presentation": presentation = "button-group",
      "density-size": size = "md",
      role = "group",
      ...groupProps
    } = props;

    return (
      <div
        ref={ref}
        role={role}
        data-dn-presentation={presentation}
        data-dn-size={size}
        {...groupProps}
      />
    );
  },
);

ButtonGroup.displayName = "ButtonGroup";
