import * as React from "react";
import type {
  DensityDepth,
  DensityPadding,
  DensitySize,
} from "density-css/contract";

export type StatusBarProps = React.HTMLAttributes<HTMLDivElement> & {
  childrenStart?: React.ReactNode;
  childrenEnd?: React.ReactNode;
  depth?: DensityDepth;
  size?: DensitySize;
  padding?: DensityPadding;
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
      depth = "1",
      size: size = "sm",
      padding = "md",
      style,
      ...statusBarProps
    } = props;

    return (
      <div
        ref={ref}
        data-dn-depth={depth}
        data-dn-padding={padding}
        data-dn-size={size}
        style={{
          ...style,
          ...rootStyle,
          padding: "var(--dn-size-control-pad)",
        }}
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
