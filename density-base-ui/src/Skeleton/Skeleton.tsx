import type { DensitySize } from "density-css/contract";
import * as React from "react";
import "./Skeleton.css";

export type SkeletonSize = DensitySize;

export type SkeletonProps = React.HTMLAttributes<HTMLSpanElement> & {
  pulse?: boolean;
  size?: SkeletonSize;
};

export const Skeleton = React.forwardRef<HTMLSpanElement, SkeletonProps>(
  function Skeleton({ className, pulse = true, size, ...props }, ref) {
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
        {...props}
      />
    );
  },
);

Skeleton.displayName = "Skeleton";
