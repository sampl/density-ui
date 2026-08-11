import * as React from "react";
import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import type { TabsRootProps as BaseTabsRootProps } from "@base-ui/react/tabs";
import type {
  DensityEmphasis,
  DensitySize,
} from "density-css/contract";
import { ListItem } from "./ListItem";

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
  renderTab?: (item: SectionTabsItem) => React.ReactNode;
  renderPanel?: (item: SectionTabsItem) => React.ReactNode;
  "density-emphasis"?: SectionTabsTabEmphasis;
  "density-size"?: SectionTabsTabSize;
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
    renderTab,
    renderPanel,
    "density-emphasis": emphasis = "secondary",
    "density-size": size = "md",
    value,
    ...rootProps
  } = props;
  const activeValue = value ?? items.find((item) => !item.disabled)?.id;

  return (
    <BaseTabs.Root ref={ref} value={value} {...rootProps}>
      <BaseTabs.List style={tabListStyle}>
        {items.map((item) => (
          <ListItem
            as={BaseTabs.Tab}
            key={item.id}
            title={renderTab ? renderTab(item) : item.label}
            value={item.id}
            disabled={item.disabled}
            density-emphasis={item.id === activeValue ? emphasis : "ghost"}
            density-size={size}
          />
        ))}
        <BaseTabs.Indicator />
      </BaseTabs.List>
      {items.map((item) => (
        <BaseTabs.Panel key={item.id} value={item.id}>
          {renderPanel ? renderPanel(item) : item.content}
        </BaseTabs.Panel>
      ))}
    </BaseTabs.Root>
  );
});

SectionTabs.displayName = "SectionTabs";
