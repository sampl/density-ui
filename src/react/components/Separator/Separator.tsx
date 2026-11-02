import { Separator as BaseSeparator } from "@base-ui/react/separator";
import * as React from "react";
import type { DensityGap } from "../../../core/index";
import "./Separator.css";

export type SeparatorOrientation = "horizontal" | "vertical";
export type SeparatorPadding = DensityGap;

export type SeparatorProps = Omit<
  React.ComponentPropsWithoutRef<typeof BaseSeparator>,
  "orientation"
> & {
  orientation?: SeparatorOrientation;
  padding?: SeparatorPadding;
};

export const Separator = React.forwardRef<HTMLDivElement, SeparatorProps>(
  function Separator(
    { orientation = "horizontal", padding = "none", className, ...props },
    ref,
  ) {
    return (
      <BaseSeparator
        ref={ref}
        className={
          className
            ? `dn-base-ui-separator ${className}`
            : "dn-base-ui-separator"
        }
        orientation={orientation}
        data-dn-separator-padding={padding}
        {...props}
      />
    );
  },
);

Separator.displayName = "Separator";
