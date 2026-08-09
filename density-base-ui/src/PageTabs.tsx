import type { DensityLevel, DensitySize } from "density-css/contract";
import * as React from "react";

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
  renderTab?: (item: PageTabsItem, state: PageTabsRenderState) => React.ReactNode;
  "density-level"?: DensityLevel;
  "density-size"?: DensitySize;
};

const rootStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "end",
  minWidth: 0,
  overflow: "hidden",
  borderBottom: "1px solid var(--dn-color-border)",
  background: "var(--dn-color-level-2)",
};

const tabStyle: React.CSSProperties = {
  appearance: "none",
  position: "relative",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  minWidth: 0,
  maxWidth: "14rem",
  minHeight: "2rem",
  margin: 0,
  marginBottom: "-1px",
  padding: "0.5rem 0.875rem",
  border: "1px solid var(--dn-color-border)",
  borderLeft: 0,
  background: "var(--dn-color-level-2)",
  color: "color-mix(in srgb, var(--dn-color-text) 64%, transparent)",
  cursor: "pointer",
  font: "inherit",
  fontSize: "var(--dn-size-sm-font)",
  lineHeight: 1.2,
  overflow: "hidden",
  textAlign: "left",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
};

const activeTabStyle: React.CSSProperties = {
  background: "var(--dn-color-level-1)",
  borderBottomColor: "var(--dn-color-level-1)",
  color: "var(--dn-color-text)",
  fontWeight: 600,
  zIndex: 1,
};

const disabledTabStyle: React.CSSProperties = {
  color: "color-mix(in srgb, var(--dn-color-text) 38%, transparent)",
  cursor: "not-allowed",
};

export const PageTabs = React.forwardRef<HTMLDivElement, PageTabsProps>(
  function PageTabs(
    {
      items,
      activeId,
      onActiveIdChange,
      renderTab,
      "density-level": densityLevel = "3",
      "density-size": densitySize = "md",
      role = "tablist",
      style,
      ...props
    },
    ref,
  ) {
    return (
      <div
        ref={ref}
        role={role}
        data-dn-level={densityLevel}
        data-dn-size={densitySize}
        style={{ ...style, ...rootStyle }}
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
              disabled={disabled}
              style={{
                ...tabStyle,
                ...(active ? activeTabStyle : {}),
                ...(disabled ? disabledTabStyle : {}),
              }}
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
