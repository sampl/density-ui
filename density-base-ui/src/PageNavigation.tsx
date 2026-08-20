import type {
  DensityDepth,
  DensityGap,
  DensitySize,
  DensityTabStyle,
} from "density-css/contract";
import * as React from "react";
import "./PageNavigation.css";

export type PageNavigationOrientation = "horizontal" | "vertical";

export type PageNavigationItem = {
  id: string;
  label: React.ReactNode;
  href?: string;
  disabled?: boolean;
  childrenStart?: React.ReactNode;
  childrenEnd?: React.ReactNode;
};

export type PageNavigationProps = Omit<
  React.HTMLAttributes<HTMLElement>,
  "children" | "onChange"
> & {
  items: PageNavigationItem[];
  activeId: string;
  onActiveIdChange?: (id: string) => void;
  orientation?: PageNavigationOrientation;
  depth?: DensityDepth;
  size?: DensitySize;
  tabStyle?: DensityTabStyle;
  gap?: DensityGap;
};

const getClassName = (className: string | undefined) =>
  className
    ? `dn-base-ui-page-navigation ${className}`
    : "dn-base-ui-page-navigation";

const getItemControlClassName = (item: PageNavigationItem) => {
  const classNames = ["dn-base-ui-page-navigation-control"];

  if (item.childrenStart != null) {
    classNames.push("dn-base-ui-page-navigation-control-has-start");
  }
  if (item.childrenEnd != null) {
    classNames.push("dn-base-ui-page-navigation-control-has-end");
  }

  return classNames.join(" ");
};

const renderItemContent = (item: PageNavigationItem) => (
  <>
    {item.childrenStart != null ? (
      <span className="dn-base-ui-page-navigation-start">
        {item.childrenStart}
      </span>
    ) : null}
    <span
      className="dn-base-ui-page-navigation-label"
      data-dn-presentation="label"
    >
      {item.label}
    </span>
    {item.childrenEnd != null ? (
      <span className="dn-base-ui-page-navigation-end">{item.childrenEnd}</span>
    ) : null}
  </>
);

export const PageNavigation = React.forwardRef<
  HTMLElement,
  PageNavigationProps
>(function PageNavigation(
  {
    items,
    activeId,
    onActiveIdChange,
    orientation = "horizontal",
    depth: densityDepth = "1",
    size: densitySize = "md",
    tabStyle = "button",
    gap,
    className,
    ...props
  },
  ref,
) {
  const navigationList = (
    <ul
      className="dn-base-ui-page-navigation-list"
      data-dn-gap={gap}
      data-dn-orientation={orientation}
      data-dn-presentation={
        tabStyle === "physical-tab" ? "physical-tabs" : undefined
      }
    >
      {items.map((item) => {
        const active = item.id === activeId;
        const disabled = Boolean(item.disabled);
        const sharedProps = {
          "aria-current": active ? ("page" as const) : undefined,
          "aria-disabled": disabled ? true : undefined,
          "data-disabled": disabled ? "" : undefined,
          "data-selected": active ? "" : undefined,
          "data-dn-depth": densityDepth,
          "data-dn-emphasis": active ? "secondary" : "ghost-primary",
          "data-dn-presentation": tabStyle,
          "data-dn-size": densitySize,
          className: getItemControlClassName(item),
        };

        return (
          <li key={item.id} className="dn-base-ui-page-navigation-item">
            {item.href != null ? (
              <a
                {...sharedProps}
                href={item.href}
                tabIndex={disabled ? -1 : undefined}
                onClick={(event) => {
                  if (disabled) {
                    event.preventDefault();
                    return;
                  }

                  onActiveIdChange?.(item.id);
                }}
              >
                {renderItemContent(item)}
              </a>
            ) : (
              <button
                {...sharedProps}
                type="button"
                disabled={disabled}
                onClick={() => {
                  if (!disabled) {
                    onActiveIdChange?.(item.id);
                  }
                }}
              >
                {renderItemContent(item)}
              </button>
            )}
          </li>
        );
      })}
    </ul>
  );

  return (
    <nav
      ref={ref}
      className={getClassName(className)}
      data-dn-orientation={orientation}
      data-dn-size={densitySize}
      {...props}
    >
      {navigationList}
    </nav>
  );
});
