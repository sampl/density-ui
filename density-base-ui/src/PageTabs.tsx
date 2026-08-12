import type { DensityDepth, DensitySize } from "density-css/contract";
import * as React from "react";
import "./PageTabs.css";

export type PageTabsItem = {
  id: string;
  label: React.ReactNode;
  disabled?: boolean;
};

export type PageTabsRenderState = {
  active: boolean;
  disabled: boolean;
};

export type PageTabsProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "children" | "onChange"
> & {
  items: PageTabsItem[];
  activeId: string;
  onActiveIdChange?: (id: string) => void;
  renderTab?: (
    item: PageTabsItem,
    state: PageTabsRenderState,
  ) => React.ReactNode;
  depth?: DensityDepth;
  size?: DensitySize;
};

const getClassName = (className: string | undefined) =>
  className ? `dn-base-ui-page-tabs ${className}` : "dn-base-ui-page-tabs";

export const PageTabs = React.forwardRef<HTMLDivElement, PageTabsProps>(
  function PageTabs(
    {
      items,
      activeId,
      onActiveIdChange,
      renderTab,
      depth: densityDepth = "1",
      size: densitySize = "md",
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
              disabled={disabled}
              className="dn-base-ui-page-tabs-tab"
              onClick={() => {
                if (!disabled) {
                  onActiveIdChange?.(item.id);
                }
              }}
            >
              {renderTab ? renderTab(item, { active, disabled }) : item.label}
            </button>
          );
        })}
      </div>
    );
  },
);
