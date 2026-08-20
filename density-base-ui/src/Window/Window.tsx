import * as React from "react";
import type { DensityPadding, DensityPresentation } from "density-css/contract";
import "./Window.css";

export type WindowPresentation = Extract<DensityPresentation, "overlay">;
export type WindowPadding = DensityPadding;

export type WindowProps = React.ComponentPropsWithoutRef<"div"> & {
  presentation?: WindowPresentation;
  padding?: WindowPadding;
};

export const Window = React.forwardRef<HTMLDivElement, WindowProps>(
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
        ? "dn-base-ui-window"
        : `dn-base-ui-window ${className}`;

    return (
      <div
        ref={ref}
        className={rootClassName}
        data-dn-border="border"
        data-dn-presentation={presentation}
        data-dn-padding={padding}
        data-dn-radius="sm"
        data-dn-shadow="md"
        {...rootProps}
      >
        {children}
      </div>
    );
  },
);

Window.displayName = "Window";
