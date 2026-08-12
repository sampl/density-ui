import * as React from "react";
import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import type { TabsRootProps as BaseTabsRootProps } from "@base-ui/react/tabs";
import type { DensityEmphasis, DensitySize } from "density-css/contract";
import { ListItem } from "./ListItem";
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
  size?: SectionTabsTabSize;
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
    size,
    value,
    onValueChange,
    ...rootProps
  } = props;

  const handleValueChange = React.useCallback(
    (nextValue: string, eventDetails: Parameters<
      NonNullable<typeof onValueChange>
    >[1]) => {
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
      <BaseTabs.List style={tabListStyle}>
        {items.map((item) => (
          <ListItem
            as={BaseTabs.Tab}
            key={item.id}
            title={item.label}
            value={item.id}
            disabled={item.disabled}
            className="dn-base-ui-section-tabs-tab"
            data-dn-emphasis={item.id === value ? emphasis : undefined}
            size={size}
          />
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
