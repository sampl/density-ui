import * as React from "react";
import type { DensityPadding, DensityPresentation } from "density-css/contract";
import "./WindowMockup.css";

export type WindowMockupPresentation = Extract<DensityPresentation, "overlay">;
export type WindowMockupPadding = DensityPadding;

export type WindowMockupProps = React.ComponentPropsWithoutRef<"div"> & {
  presentation?: WindowMockupPresentation;
  padding?: WindowMockupPadding;
};

export const WindowMockup = React.forwardRef<HTMLDivElement, WindowMockupProps>(
  (props, ref) => {
    const {
      className,
      children,
      presentation: presentation = "overlay",
      padding = "md",
      ...rootProps
    } = props;

    const rootClassName =
      className == null
        ? "dn-base-ui-window-mockup"
        : `dn-base-ui-window-mockup ${className}`;

    return (
      <div
        ref={ref}
        className={rootClassName}
        data-dn-presentation={presentation}
        data-dn-padding={padding}
        {...rootProps}
      >
        {children}
      </div>
    );
  },
);

WindowMockup.displayName = "WindowMockup";
