import * as React from "react";
import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import type { TabsRootProps as BaseTabsRootProps } from "@base-ui/react/tabs";
import type {
  DensityEmphasis,
  DensityPadding,
  DensitySize,
  DensityTabStyle,
} from "density-css/contract";
import "./SectionTabs.css";

export type SectionTabsTabEmphasis = DensityEmphasis;
export type SectionTabsTabSize = DensitySize;

export type SectionTabsItem = {
  id: string;
  label: React.ReactNode;
  content: React.ReactNode;
  disabled?: boolean;
};

export type SectionTabsProps = Omit<BaseTabsRootProps, "children"> & {
  items: SectionTabsItem[];
  emphasis?: SectionTabsTabEmphasis;
  padding?: DensityPadding;
  size?: SectionTabsTabSize;
  tabStyle?: DensityTabStyle;
};

const tabListStyle: React.CSSProperties = {
  display: "inline-flex",
  gap: 1,
};

export const SectionTabs = React.forwardRef<
  React.ComponentRef<typeof BaseTabs.Root>,
  SectionTabsProps
>((props, ref) => {
  const {
    items,
    emphasis,
    padding,
    size,
    tabStyle = "button",
    value,
    onValueChange,
    ...rootProps
  } = props;

  const handleValueChange = React.useCallback(
    (
      nextValue: string,
      eventDetails: Parameters<NonNullable<typeof onValueChange>>[1],
    ) => {
      onValueChange?.(nextValue, eventDetails);
    },
    [onValueChange],
  );

  return (
    <BaseTabs.Root
      ref={ref}
      value={value}
      onValueChange={handleValueChange}
      {...rootProps}
    >
      <BaseTabs.List
        data-dn-padding={padding}
        style={{ ...tabListStyle, padding: "var(--dn-size-padding)" }}
      >
        {items.map((item) => (
          <BaseTabs.Tab
            key={item.id}
            value={item.id}
            disabled={item.disabled}
            className="dn-base-ui-section-tabs-tab"
            data-dn-emphasis={
              item.id === value
                ? (emphasis ?? "ghost-primary")
                : "ghost-secondary"
            }
            data-dn-presentation={tabStyle}
            data-dn-size={size}
            data-selected={item.id === value ? "" : undefined}
          >
            <span
              className="dn-base-ui-section-tabs-label"
              data-dn-presentation="label"
            >
              {item.label}
            </span>
          </BaseTabs.Tab>
        ))}
        <BaseTabs.Indicator />
      </BaseTabs.List>
      {items.map((item) => (
        <BaseTabs.Panel key={item.id} value={item.id}>
          {item.content}
        </BaseTabs.Panel>
      ))}
    </BaseTabs.Root>
  );
});

SectionTabs.displayName = "SectionTabs";
