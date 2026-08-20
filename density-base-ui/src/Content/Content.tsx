import * as React from "react";
import type { DensityEmphasis, DensitySize } from "density-css/contract";
import "./Content.css";

export type ContentEmphasis = Extract<DensityEmphasis, "primary" | "secondary">;
export type ContentSize = DensitySize;

export type ContentProps = React.HTMLAttributes<HTMLElement> & {
  as?: React.ElementType;
  emphasis?: ContentEmphasis;
  size?: ContentSize;
};

export const Content = React.forwardRef<HTMLElement, ContentProps>(
  function Content(
    { as, children, className, emphasis, size, ...contentProps },
    ref,
  ) {
    const Component = (as ?? "article") as React.ElementType;

    return (
      <Component
        ref={ref}
        className={
          className ? `dn-base-ui-content ${className}` : "dn-base-ui-content"
        }
        data-dn-emphasis={emphasis}
        data-dn-size={size}
        {...contentProps}
      >
        {children}
      </Component>
    );
  },
);

Content.displayName = "Content";
