import type { DensitySize } from "density-css/contract";
import * as React from "react";
import "./Skeleton.css";

export type SkeletonSize = DensitySize;

export type SkeletonProps = Omit<
  React.HTMLAttributes<HTMLSpanElement>,
  "children"
> & {
  pulse?: boolean;
  size?: SkeletonSize;
};

export const Skeleton = React.forwardRef<HTMLSpanElement, SkeletonProps>(
  function Skeleton({ className, pulse = false, size, ...props }, ref) {
    const spanProps: React.HTMLAttributes<HTMLSpanElement> = { ...props };
    delete spanProps.children;
    const skeletonClassName = className
      ? `dn-base-ui-skeleton ${className}`
      : "dn-base-ui-skeleton";

    return (
      <span
        ref={ref}
        aria-hidden="true"
        className={skeletonClassName}
        data-dn-pulse={pulse}
        data-dn-size={size}
        {...spanProps}
      />
    );
  },
);

Skeleton.displayName = "Skeleton";
