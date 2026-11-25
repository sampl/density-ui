import * as React from "react";
import type {
  DensityDepth,
  DensityAppearance,
  DensityEmphasis,
  DensityPadding,
  DensityRadius,
  DensitySize,
  DensityOrientation,
} from "../../../core/index";
import "../../shared/icons/supporting-icons.css";
import "./ListRow.css";

// ListRow is the shared row anatomy for button-like controls that need more than
// one text node. The outer element is clickable for
// interaction states, while nested label spans own title/subtitle typography.
// Consumers can swap the root with `as` so Base UI primitives keep their
// accessibility behavior and state wiring.
type ListRowOwnProps = {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  textOrientation?: DensityOrientation;
  titlePair?: boolean;
  childrenStart?: React.ReactNode;
  childrenEnd?: React.ReactNode;
  active?: boolean;
  padding?: DensityPadding;
  size?: DensitySize;
  emphasis?: DensityEmphasis;
  depth?: DensityDepth;
};

export type ListRowProps = ListRowOwnProps & {
  as?: React.ElementType;
  value?: unknown;
} & Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    keyof ListRowOwnProps | "children" | "title" | "value"
  >;

export const ListRow = React.forwardRef<HTMLElement, ListRowProps>(
  (props, ref) => {
    const {
      as,
      title,
      subtitle,
      textOrientation = "vertical",
      titlePair = true,
      childrenStart,
      childrenEnd,
      active = false,
      padding = true,
      size,
      emphasis,
      depth,
      className,
      ...listRowProps
    } = props;
    const Component = (as ?? "button") as React.ElementType;
    const listRowDataProps = listRowProps as {
      "data-dn-clickable"?: "semantic-ghost";
      "data-dn-appearance"?: DensityAppearance;
      "data-dn-emphasis"?: DensityEmphasis;
      "data-dn-radius"?: DensityRadius;
      "data-dn-depth"?: DensityDepth | `${DensityDepth}`;
    };
    // Keep legacy attributes working while giving explicit React props priority.
    const resolvedAppearance =
      listRowDataProps["data-dn-appearance"] ?? "ghost";
    const resolvedEmphasis =
      emphasis ?? listRowDataProps["data-dn-emphasis"] ?? "primary";
    const resolvedDepth = depth ?? listRowDataProps["data-dn-depth"];
    const listRowClassNames = ["dn-base-ui-list-item"];
    if (subtitle != null) {
      listRowClassNames.push("dn-base-ui-list-item-has-subtitle");
    }
    if (textOrientation === "horizontal") {
      listRowClassNames.push("dn-base-ui-list-item-text-horizontal");
    }
    if (className) {
      listRowClassNames.push(className);
    }
    const listRowClassName = listRowClassNames.join(" ");

    return (
      <Component
        ref={ref}
        className={listRowClassName}
        {...listRowProps}
        data-dn-appearance={resolvedAppearance}
        data-dn-emphasis={resolvedEmphasis}
        data-dn-depth={resolvedDepth}
        data-dn-clickable={listRowDataProps["data-dn-clickable"] ?? ""}
        data-dn-radius={listRowDataProps["data-dn-radius"] ?? "sm"}
        data-dn-padding={padding ? undefined : "false"}
        data-dn-size={size}
        data-dn-active={active ? "" : undefined}
        data-dn-reveal=""
      >
        {childrenStart != null ? (
          <span className="dn-base-ui-list-item-start dn-supporting-icon-slot">
            {childrenStart}
          </span>
        ) : null}
        <span
          className="dn-base-ui-list-item-content"
          data-dn-title-pair={titlePair ? "" : undefined}
          data-dn-orientation={titlePair ? textOrientation : undefined}
        >
          <span
            className="dn-base-ui-list-item-title"
            data-dn-title-pair-title={titlePair ? "" : undefined}
          >
            {title}
          </span>
          {subtitle != null ? (
            <span
              className="dn-base-ui-list-item-subtitle"
              data-dn-title-pair-subtitle={titlePair ? "" : undefined}
            >
              {subtitle}
            </span>
          ) : null}
        </span>
        {childrenEnd != null ? (
          <span className="dn-base-ui-list-item-end dn-supporting-icon-slot">
            {childrenEnd}
          </span>
        ) : null}
      </Component>
    );
  },
);

ListRow.displayName = "ListRow";
