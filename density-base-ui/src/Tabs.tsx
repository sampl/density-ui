import * as React from "react";
import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import type { TabsRootProps as BaseTabsRootProps } from "@base-ui/react/tabs";
import type {
  DensityEmphasis,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";

export type TabsTabEmphasis = DensityEmphasis;
export type TabsTabPresentation = Extract<DensityPresentation, "button">;
export type TabsTabSize = DensitySize;

export type TabsItem = {
  id: string;
  label: React.ReactNode;
  content: React.ReactNode;
  disabled?: boolean;
};

export type TabsProps = Omit<BaseTabsRootProps, "children"> & {
  items: TabsItem[];
  renderTab?: (item: TabsItem) => React.ReactNode;
  renderPanel?: (item: TabsItem) => React.ReactNode;
  "density-emphasis"?: TabsTabEmphasis;
  "density-presentation"?: TabsTabPresentation;
  "density-size"?: TabsTabSize;
};

const tabListStyle: React.CSSProperties = {
  display: "inline-flex",
  gap: 1,
};

export const Tabs = React.forwardRef<
  React.ComponentRef<typeof BaseTabs.Root>,
  TabsProps
>((props, ref) => {
  const {
    items,
    renderTab,
    renderPanel,
    "density-emphasis": emphasis = "secondary",
    "density-presentation": presentation = "button",
    "density-size": size = "md",
    value,
    ...rootProps
  } = props;
  const activeValue = value ?? items.find((item) => !item.disabled)?.id;

  return (
    <BaseTabs.Root ref={ref} value={value} {...rootProps}>
      <BaseTabs.List style={tabListStyle}>
        {items.map((item) => (
          <BaseTabs.Tab
            key={item.id}
            value={item.id}
            disabled={item.disabled}
            data-dn-emphasis={item.id === activeValue ? emphasis : "ghost"}
            data-dn-presentation={presentation}
            data-dn-size={size}
          >
            {renderTab ? renderTab(item) : item.label}
          </BaseTabs.Tab>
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

Tabs.displayName = "Tabs";
