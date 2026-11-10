import type {
  DensityDepth,
  DensityGap,
  DensityPadding,
  DensitySize,
} from "../../../core/index";
import * as React from "react";
import "../../shared/icons/supporting-icons.css";
import "./Navigation.css";

export type NavigationOrientation = "horizontal" | "vertical";
export type NavigationVariant = "button" | "physical-tab" | "underline-tabs";

export type NavigationItem = {
  id: string;
  label: React.ReactNode;
  href?: string;
  disabled?: boolean;
  childrenStart?: React.ReactNode;
  childrenEnd?: React.ReactNode;
};

export type NavigationProps = Omit<
  React.HTMLAttributes<HTMLElement>,
  "children" | "onChange"
> & {
  items: NavigationItem[];
  activeId: string;
  onActiveIdChange?: (id: string) => void;
  orientation?: NavigationOrientation;
  depth?: DensityDepth;
  size?: DensitySize;
  variant?: NavigationVariant;
  gap?: DensityGap;
  padding?: DensityPadding;
};

const getClassName = (className: string | undefined) =>
  className ? `dn-base-ui-navigation ${className}` : "dn-base-ui-navigation";

const getItemControlClassName = (item: NavigationItem) => {
  const classNames = ["dn-base-ui-navigation-control"];

  if (item.childrenStart != null) {
    classNames.push("dn-base-ui-navigation-control-has-start");
  }
  if (item.childrenEnd != null) {
    classNames.push("dn-base-ui-navigation-control-has-end");
  }

  return classNames.join(" ");
};

const renderItemContent = (item: NavigationItem) => (
  <>
    {item.childrenStart != null ? (
      <span className="dn-base-ui-navigation-start dn-supporting-icon-slot">
        {item.childrenStart}
      </span>
    ) : null}
    <span className="dn-base-ui-navigation-label">{item.label}</span>
    {item.childrenEnd != null ? (
      <span className="dn-base-ui-navigation-end dn-supporting-icon-slot">
        {item.childrenEnd}
      </span>
    ) : null}
  </>
);

export const Navigation = React.forwardRef<HTMLElement, NavigationProps>(
  function Navigation(
    {
      items,
      activeId,
      onActiveIdChange,
      orientation = "horizontal",
      depth: densityDepth = 0,
      size: densitySize,
      padding = true,
      variant = "button",
      gap,
      className,
      ...props
    },
    ref,
  ) {
    const navigationList = (
      <ul
        className="dn-base-ui-navigation-list"
        data-dn-gap={gap}
        data-dn-orientation={orientation}
        data-dn-navigation-variant={variant}
      >
        {items.map((item) => {
          const active = item.id === activeId;
          const disabled = Boolean(item.disabled);
          const sharedProps = {
            "aria-current": active ? ("page" as const) : undefined,
            "aria-disabled": disabled ? true : undefined,
            "data-disabled": disabled ? "" : undefined,
            "data-selected": active ? "" : undefined,
            "data-dn-depth":
              variant === "physical-tab" && !active ? undefined : densityDepth,
            "data-dn-appearance": active ? "filled" : "ghost",
            "data-dn-emphasis": active ? "secondary" : "primary",
            "data-dn-clickable": "",
            "data-dn-navigation-variant": variant,
            "data-dn-radius": "sm",
            "data-dn-size": densitySize,
            "data-dn-padding": padding ? undefined : "false",
            className: getItemControlClassName(item),
          };

          return (
            <li key={item.id} className="dn-base-ui-navigation-item">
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
  },
);
