import * as React from "react";
import type { DensityEmphasis, DensitySize } from "density-css/contract";
import "./ListItem.css";

// ListItem is the shared row anatomy for button-like controls that need more than
// one text node. The outer element keeps Density's button presentation for
// interaction states, while nested label spans own title/subtitle typography.
// Consumers can swap the root with `as` so Base UI primitives keep their
// accessibility behavior and state wiring.
export type ListItemSize = DensitySize;
export type ListItemEmphasis = DensityEmphasis;

const listItemSubtitleSizeBySize: Record<ListItemSize, ListItemSize> = {
  "2xs": "2xs",
  xs: "2xs",
  sm: "xs",
  md: "sm",
  lg: "md",
  xl: "lg",
  "2xl": "xl",
  "3xl": "2xl",
};

type ListItemOwnProps = {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  childrenStart?: React.ReactNode;
  childrenEnd?: React.ReactNode;
  active?: boolean;
  size?: ListItemSize;
};

export type ListItemProps = ListItemOwnProps & {
  as?: React.ElementType;
  value?: unknown;
} & Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    keyof ListItemOwnProps | "children" | "title" | "value"
  >;

export const ListItem = React.forwardRef<HTMLElement, ListItemProps>(
  (props, ref) => {
    const {
      as,
      title,
      subtitle,
      childrenStart,
      childrenEnd,
      active = false,
      size,
      className,
      ...listItemProps
    } = props;
    const Component = (as ?? "button") as React.ElementType;
    const subtitleSize =
      size == null ? undefined : listItemSubtitleSizeBySize[size];
    const listItemDataProps = listItemProps as {
      "data-dn-emphasis"?: ListItemEmphasis;
    };
    const emphasis = listItemDataProps["data-dn-emphasis"] ?? "ghost";
    const listItemClassNames = ["dn-base-ui-list-item"];
    if (subtitle != null) {
      listItemClassNames.push("dn-base-ui-list-item-has-subtitle");
    }
    if (className) {
      listItemClassNames.push(className);
    }
    const listItemClassName = listItemClassNames.join(" ");

    return (
      <Component
        ref={ref}
        className={listItemClassName}
        {...listItemProps}
        data-dn-emphasis={emphasis}
        data-dn-presentation="button"
        data-dn-size={size}
        data-dn-active={active ? "" : undefined}
      >
        {childrenStart != null ? (
          <span className="dn-base-ui-list-item-start">{childrenStart}</span>
        ) : null}
        <span className="dn-base-ui-list-item-content">
          <span
            className="dn-base-ui-list-item-title"
            data-dn-presentation="label"
          >
            {title}
          </span>
          {subtitle != null ? (
            <span
              className="dn-base-ui-list-item-subtitle"
              data-dn-emphasis="secondary"
              data-dn-presentation="label"
              data-dn-size={subtitleSize}
            >
              {subtitle}
            </span>
          ) : null}
        </span>
        {childrenEnd != null ? (
          <span className="dn-base-ui-list-item-end">{childrenEnd}</span>
        ) : null}
      </Component>
    );
  },
);

ListItem.displayName = "ListItem";
