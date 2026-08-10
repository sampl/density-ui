import * as React from "react";
import type { DensityEmphasis, DensitySize } from "density-css/contract";
import "./Item.css";

// Item is the shared row anatomy for button-like controls that need more than
// one text node. The outer element keeps Density's button presentation for
// interaction states, while nested label spans own title/subtitle typography.
// Consumers can swap the root with `as` so Base UI primitives keep their
// accessibility behavior and state wiring.
export type ItemEmphasis = DensityEmphasis;
export type ItemSize = DensitySize;

const itemSubtitleSizeBySize: Record<ItemSize, ItemSize> = {
  "2xs": "2xs",
  xs: "2xs",
  sm: "xs",
  md: "sm",
  lg: "md",
  xl: "lg",
  "2xl": "xl",
  "3xl": "2xl",
};

type ItemOwnProps = {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  childrenStart?: React.ReactNode;
  childrenEnd?: React.ReactNode;
  "density-emphasis"?: ItemEmphasis;
  "density-size"?: ItemSize;
};

export type ItemProps = ItemOwnProps & {
  as?: React.ElementType;
  value?: unknown;
} & Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    keyof ItemOwnProps | "children" | "title" | "value"
  >;

export const Item = React.forwardRef<HTMLElement, ItemProps>((props, ref) => {
  const {
    as,
    title,
    subtitle,
    childrenStart,
    childrenEnd,
    "density-emphasis": emphasis = "secondary",
    "density-size": size = "md",
    className,
    ...itemProps
  } = props;
  const Component = (as ?? "button") as React.ElementType;
  const subtitleSize = itemSubtitleSizeBySize[size];
  const itemClassName = className
    ? `dn-base-ui-item ${className}`
    : "dn-base-ui-item";

  return (
    <Component
      ref={ref}
      className={itemClassName}
      {...itemProps}
      data-dn-emphasis={emphasis}
      data-dn-presentation="button"
      data-dn-size={size}
    >
      {childrenStart != null ? (
        <span className="dn-base-ui-item-start">{childrenStart}</span>
      ) : null}
      <span className="dn-base-ui-item-content">
        <span
          className="dn-base-ui-item-title"
          data-dn-presentation="label"
          data-dn-size={size}
        >
          {title}
        </span>
        {subtitle != null ? (
          <span
            className="dn-base-ui-item-subtitle"
            data-dn-emphasis="secondary"
            data-dn-presentation="label"
            data-dn-size={subtitleSize}
          >
            {subtitle}
          </span>
        ) : null}
      </span>
      {childrenEnd != null ? (
        <span className="dn-base-ui-item-end">{childrenEnd}</span>
      ) : null}
    </Component>
  );
});

Item.displayName = "Item";
