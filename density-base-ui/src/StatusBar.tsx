import * as React from "react";
import type { DensityLevel, DensitySize } from "density-css/contract";

export type StatusBarProps = React.HTMLAttributes<HTMLDivElement> & {
  childrenStart?: React.ReactNode;
  childrenEnd?: React.ReactNode;
  "density-level"?: DensityLevel;
  "density-size"?: DensitySize;
};

const rootStyle = {
  alignItems: "center",
  columnGap: "0.5rem",
  display: "grid",
  gridTemplateColumns: "1fr auto 1fr",
  width: "100%",
} satisfies React.CSSProperties;

const slotStyle = {
  alignItems: "center",
  columnGap: "0.375rem",
  display: "flex",
  minWidth: 0,
} satisfies React.CSSProperties;

export const StatusBar = React.forwardRef<HTMLDivElement, StatusBarProps>(
  (props, ref) => {
    const {
      children,
      childrenStart,
      childrenEnd,
      "density-level": level = "3",
      "density-size": size = "sm",
      style,
      ...statusBarProps
    } = props;

    return (
      <div
        ref={ref}
        data-dn-level={level}
        data-dn-size={size}
        style={{ ...style, ...rootStyle }}
        {...statusBarProps}
      >
        {childrenStart != null ? (
          <div style={{ ...slotStyle, gridColumn: 1, justifySelf: "start" }}>
            {childrenStart}
          </div>
        ) : null}
        {children != null ? (
          <div style={{ ...slotStyle, gridColumn: 2, justifySelf: "center" }}>
            {children}
          </div>
        ) : null}
        {childrenEnd != null ? (
          <div style={{ ...slotStyle, gridColumn: 3, justifySelf: "end" }}>
            {childrenEnd}
          </div>
        ) : null}
      </div>
    );
  },
);

StatusBar.displayName = "StatusBar";
