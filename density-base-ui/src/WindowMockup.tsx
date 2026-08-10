import * as React from "react";
import "./WindowMockup.css";

export type WindowMockupProps = Omit<
  React.ComponentPropsWithoutRef<"div">,
  "children"
>;

export const WindowMockup = React.forwardRef<HTMLDivElement, WindowMockupProps>(
  (props, ref) => {
    const { className, ...rootProps } = props;

    const rootClassName =
      className == null
        ? "dn-base-ui-window-mockup"
        : `dn-base-ui-window-mockup ${className}`;

    return <div ref={ref} className={rootClassName} {...rootProps} />;
  },
);

WindowMockup.displayName = "WindowMockup";
