import * as React from "react";
import "./ResizeRail.css";

export type ResizeRailOrientation = "horizontal" | "vertical";

export type ResizeRailProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "children"
> & {
  /** The visible rail direction. Vertical rails separate side-by-side panels. */
  orientation?: ResizeRailOrientation;
};

export const ResizeRail = React.forwardRef<HTMLDivElement, ResizeRailProps>(
  function ResizeRail({ className, orientation = "vertical", ...props }, ref) {
    return (
      <div
        ref={ref}
        aria-hidden="true"
        className={
          className
            ? `dn-base-ui-resize-rail ${className}`
            : "dn-base-ui-resize-rail"
        }
        data-dn-resize-rail-orientation={orientation}
        {...props}
      >
        <div className="dn-base-ui-resize-rail__target" />
      </div>
    );
  },
);

ResizeRail.displayName = "ResizeRail";
