import type {
  DensityLevel,
  DensityPadding,
  DensitySize,
} from "density-css/contract";
import * as React from "react";
import { Panel } from "./Panel";

export type VerticalGlobalNavItem = {
  id: string;
  label: string;
  icon: React.ReactNode;
  disabled?: boolean;
};

export type VerticalGlobalNavRenderState = {
  active: boolean;
  disabled: boolean;
};

export type VerticalGlobalNavProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "children" | "onChange"
> & {
  items: VerticalGlobalNavItem[];
  activeId: string;
  onActiveIdChange?: (id: string) => void;
  renderItem?: (
    item: VerticalGlobalNavItem,
    state: VerticalGlobalNavRenderState,
  ) => React.ReactNode;
  "density-level"?: DensityLevel;
  "density-size"?: DensitySize;
  padding?: DensityPadding;
};

const rootStyle: React.CSSProperties = {
  alignItems: "center",
  borderRight: "1px solid var(--dn-color-border)",
  boxSizing: "border-box",
  gap: "0.375rem",
  minHeight: 0,
};

const itemStyle: React.CSSProperties = {
  appearance: "none",
  alignItems: "center",
  border: 0,
  boxSizing: "border-box",
  cursor: "pointer",
  display: "inline-grid",
  font: "inherit",
  fontWeight: 700,
  height: "2.25rem",
  justifyContent: "center",
  margin: 0,
  padding: 0,
  width: "2.25rem",
};

const activeItemStyle: React.CSSProperties = {
  color: "var(--dn-color-text)",
};

const disabledItemStyle: React.CSSProperties = {
  color: "color-mix(in srgb, var(--dn-color-text) 38%, transparent)",
  cursor: "not-allowed",
};

export const VerticalGlobalNav = React.forwardRef<
  HTMLDivElement,
  VerticalGlobalNavProps
>(function VerticalGlobalNav(
  {
    items,
    activeId,
    onActiveIdChange,
    renderItem,
    "density-level": densityLevel = "2",
    "density-size": densitySize = "sm",
    padding,
    role = "navigation",
    style,
    ...props
  },
  ref,
) {
  return (
    <Panel
      ref={ref}
      role={role}
      density-level={densityLevel}
      padding={padding ?? "md"}
      size={densitySize}
      style={{ ...rootStyle, ...style }}
      {...props}
    >
      {items.map((item) => {
        const active = item.id === activeId;
        const disabled = Boolean(item.disabled);

        return (
          <button
            key={item.id}
            type="button"
            aria-current={active ? "page" : undefined}
            aria-disabled={disabled}
            aria-label={item.label}
            data-dn-active={active ? "" : undefined}
            data-dn-emphasis="ghost"
            data-dn-presentation="button"
            data-dn-size={densitySize}
            disabled={disabled}
            title={item.label}
            style={{
              ...itemStyle,
              ...(active ? activeItemStyle : {}),
              ...(disabled ? disabledItemStyle : {}),
            }}
            onClick={() => {
              if (!disabled) {
                onActiveIdChange?.(item.id);
              }
            }}
          >
            {renderItem ? renderItem(item, { active, disabled }) : item.icon}
          </button>
        );
      })}
    </Panel>
  );
});

VerticalGlobalNav.displayName = "VerticalGlobalNav";
