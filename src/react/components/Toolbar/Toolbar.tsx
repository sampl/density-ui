import * as React from "react";
import type {
  DensityDepth,
  DensityBorder,
  DensityPadding,
  DensitySize,
} from "../../../core/index";
import { View } from "../View/View";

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
      <View
        ref={ref}
        border={border}
        depth={depth}
        gap="none"
        layout="grid"
        orientation={orientation}
        padding={padding}
        size={size}
        style={{
          // The slots are placed explicitly. Preserve row auto-flow for any
          // implicit tracks while View uses orientation to set its grid flow.
          gridAutoFlow: "row",
          ...style,
          ...(orientation === "horizontal"
            ? horizontalRootStyle
            : verticalRootStyle),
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
      </View>
    );
  },
);

Toolbar.displayName = "Toolbar";
