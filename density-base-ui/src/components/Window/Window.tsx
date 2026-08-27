import * as React from "react";
import type { DensityPadding } from "density-css/contract";
import { Close } from "../Close/Close";
import "./Window.css";

export type WindowPadding = DensityPadding;

export type WindowProps = React.ComponentPropsWithoutRef<"div"> & {
  padding?: WindowPadding;
  dismissable?: boolean;
  onDismiss?: () => void;
};

export const Window = React.forwardRef<HTMLDivElement, WindowProps>(
  (props, ref) => {
    const {
      className,
      children,
      dismissable = false,
      onDismiss,
      padding = true,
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
        data-dn-depth="1"
        data-dn-padding={padding ? undefined : "false"}
        data-dn-radius="sm"
        data-dn-shadow="md"
        {...rootProps}
      >
        {dismissable ? (
          <Close
            className="dn-base-ui-window-dismiss"
            emphasis="ghost-primary"
            onClick={onDismiss}
          />
        ) : null}
        {children}
      </div>
    );
  },
);

Window.displayName = "Window";
