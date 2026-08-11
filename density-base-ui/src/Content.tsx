import * as React from "react";
import type { DensityEmphasis, DensitySize } from "density-css/contract";

export type ContentEmphasis = Extract<DensityEmphasis, "primary" | "secondary">;
export type ContentSize = DensitySize;

export type ContentProps = React.HTMLAttributes<HTMLElement> & {
  as?: React.ElementType;
  emphasis?: ContentEmphasis;
  size?: ContentSize;
};

export const Content = React.forwardRef<HTMLElement, ContentProps>(
  function Content(
    {
      as,
      children,
      emphasis = "primary",
      size = "md",
      ...contentProps
    },
    ref,
  ) {
    const Component = (as ?? "div") as React.ElementType;

    return (
      <Component
        ref={ref}
        data-dn-emphasis={emphasis}
        data-dn-presentation="content"
        data-dn-size={size}
        {...contentProps}
      >
        {children}
      </Component>
    );
  },
);

Content.displayName = "Content";
