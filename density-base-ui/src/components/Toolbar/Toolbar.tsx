import * as React from "react";
import type {
  DensityDepth,
  DensityBorder,
  DensityPadding,
  DensitySize,
} from "density-css/contract";

export type ToolbarProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "children"
> & {
  border?: ToolbarBorder;
  childrenStart?: React.ReactNode;
  childrenMiddle?: React.ReactNode;
  childrenEnd?: React.ReactNode;
  depth?: DensityDepth;
  orientation?: ToolbarOrientation;
  size?: DensitySize;
  padding?: DensityPadding;
};

export type ToolbarBorder = DensityBorder;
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
      border = "none",
      childrenStart,
      childrenMiddle,
      childrenEnd,
      depth,
      orientation = "horizontal",
      size,
      padding = true,
      style,
      ...toolbarProps
    } = props;

    return (
      <div
        ref={ref}
        data-dn-border={border}
        data-dn-depth={depth}
        data-dn-padding={padding ? undefined : "false"}
        data-dn-size={size}
        style={{
          ...style,
          ...(orientation === "horizontal"
            ? horizontalRootStyle
            : verticalRootStyle),
          padding: padding
            ? "calc(var(--dn-size-current-height) * 0.25 * var(--dn-padding-factor))"
            : 0,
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
