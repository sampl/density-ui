import type {
  DensityDepth,
  DensitySize,
  DensityTabStyle,
} from "density-css/contract";
import * as React from "react";
import "./PageTabs.css";

export type PageTabsItem = {
  id: string;
  label: React.ReactNode;
  disabled?: boolean;
};

export type PageTabsProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "children" | "onChange"
> & {
  items: PageTabsItem[];
  activeId: string;
  onActiveIdChange?: (id: string) => void;
  depth?: DensityDepth;
  size?: DensitySize;
  tabStyle?: DensityTabStyle;
};

const getClassName = (className: string | undefined) =>
  className ? `dn-base-ui-page-tabs ${className}` : "dn-base-ui-page-tabs";

export const PageTabs = React.forwardRef<HTMLDivElement, PageTabsProps>(
  function PageTabs(
    {
      items,
      activeId,
      onActiveIdChange,
      depth: densityDepth = "1",
      size: densitySize = "md",
      tabStyle = "physical-tab",
      role = "tablist",
      className,
      style,
      ...props
    },
    ref,
  ) {
    return (
      <div
        ref={ref}
        role={role}
        data-dn-size={densitySize}
        className={getClassName(className)}
        style={style}
        {...props}
      >
        {items.map((item) => {
          const active = item.id === activeId;
          const disabled = Boolean(item.disabled);

          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              aria-disabled={disabled}
              data-dn-active={active ? "" : undefined}
              data-dn-depth={densityDepth}
              data-dn-presentation={tabStyle}
              data-selected={active ? "" : undefined}
              disabled={disabled}
              className="dn-base-ui-page-tabs-tab"
              onClick={() => {
                if (!disabled) {
                  onActiveIdChange?.(item.id);
                }
              }}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    );
  },
);
