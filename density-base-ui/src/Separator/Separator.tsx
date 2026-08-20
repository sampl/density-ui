import { Separator as BaseSeparator } from "@base-ui/react/separator";
import * as React from "react";
import "./Separator.css";

export type SeparatorOrientation = "horizontal" | "vertical";

export type SeparatorProps = Omit<
  React.ComponentPropsWithoutRef<typeof BaseSeparator>,
  "orientation"
> & {
  orientation?: SeparatorOrientation;
};

export const Separator = React.forwardRef<HTMLDivElement, SeparatorProps>(
  function Separator(
    { orientation = "horizontal", className, ...props },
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
        {...props}
      />
    );
  },
);

Separator.displayName = "Separator";
