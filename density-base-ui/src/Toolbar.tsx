import * as React from "react";
import type {
  DensityDepth,
  DensityPadding,
  DensitySize,
} from "density-css/contract";

export type ToolbarProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "children"
> & {
  childrenStart?: React.ReactNode;
  childrenMiddle?: React.ReactNode;
  childrenEnd?: React.ReactNode;
  depth?: DensityDepth;
  orientation?: ToolbarOrientation;
  size?: DensitySize;
  padding?: DensityPadding;
};

export type ToolbarOrientation = "horizontal" | "vertical";

const horizontalRootStyle = {
  alignItems: "center",
  columnGap: "0.5rem",
  display: "grid",
  gridTemplateColumns: "1fr auto 1fr",
  width: "100%",
} satisfies React.CSSProperties;

const verticalRootStyle = {
  display: "grid",
  gridTemplateRows: "1fr auto 1fr",
  rowGap: "0.5rem",
  width: "100%",
} satisfies React.CSSProperties;

const slotStyle = {
  alignItems: "center",
  columnGap: "0.375rem",
  display: "flex",
  minWidth: 0,
} satisfies React.CSSProperties;

export const Toolbar = React.forwardRef<HTMLDivElement, ToolbarProps>(
  (props, ref) => {
    const {
      childrenStart,
      childrenMiddle,
      childrenEnd,
      depth = "1",
      orientation = "horizontal",
      size: size = "md",
      padding = "md",
      style,
      ...toolbarProps
    } = props;

    return (
      <div
        ref={ref}
        data-dn-depth={depth}
        data-dn-padding={padding}
        data-dn-presentation="toolbar"
        data-dn-size={size}
        style={{
          ...style,
          ...(orientation === "horizontal"
            ? horizontalRootStyle
            : verticalRootStyle),
          padding: "var(--dn-size-control-pad)",
        }}
        {...toolbarProps}
      >
        {childrenStart != null ? (
          <div
            style={
              orientation === "horizontal"
                ? { ...slotStyle, gridColumn: 1, justifySelf: "start" }
                : {
                    ...slotStyle,
                    alignSelf: "start",
                    flexDirection: "column",
                    gridRow: 1,
                  }
            }
          >
            {childrenStart}
          </div>
        ) : null}
        {childrenMiddle != null ? (
          <div
            style={
              orientation === "horizontal"
                ? { ...slotStyle, gridColumn: 2, justifySelf: "center" }
                : {
                    ...slotStyle,
                    alignSelf: "center",
                    flexDirection: "column",
                    gridRow: 2,
                  }
            }
          >
            {childrenMiddle}
          </div>
        ) : null}
        {childrenEnd != null ? (
          <div
            style={
              orientation === "horizontal"
                ? { ...slotStyle, gridColumn: 3, justifySelf: "end" }
                : {
                    ...slotStyle,
                    alignSelf: "end",
                    flexDirection: "column",
                    gridRow: 3,
                  }
            }
          >
            {childrenEnd}
          </div>
        ) : null}
      </div>
    );
  },
);

Toolbar.displayName = "Toolbar";
