import * as React from "react";
import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import type {
  TabsIndicatorProps as BaseTabsIndicatorProps,
  TabsListProps as BaseTabsListProps,
  TabsPanelProps as BaseTabsPanelProps,
  TabsRootProps as BaseTabsRootProps,
  TabsTabProps as BaseTabsTabProps,
} from "@base-ui/react/tabs";
import type {
  DensityHierarchy,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";

export type TabsRootProps = BaseTabsRootProps;
export type TabsListProps = BaseTabsListProps;
export type TabsPanelProps = BaseTabsPanelProps;
export type TabsIndicatorProps = BaseTabsIndicatorProps;
export type TabsTabHierarchy = DensityHierarchy;
export type TabsTabPresentation = Extract<DensityPresentation, "button">;
export type TabsTabSize = DensitySize;
export type TabsTabProps = BaseTabsTabProps & {
  "density-hierarchy"?: TabsTabHierarchy;
  "density-presentation"?: TabsTabPresentation;
  "density-size"?: TabsTabSize;
};

const TabsRoot = React.forwardRef<
  React.ComponentRef<typeof BaseTabs.Root>,
  TabsRootProps
>((props, ref) => {
  return <BaseTabs.Root ref={ref} {...props} />;
});

const TabsList = React.forwardRef<
  React.ComponentRef<typeof BaseTabs.List>,
  TabsListProps
>((props, ref) => {
  return <BaseTabs.List ref={ref} {...props} />;
});

const TabsTab = React.forwardRef<
  React.ComponentRef<typeof BaseTabs.Tab>,
  TabsTabProps
>((props, ref) => {
  const {
    "density-hierarchy": hierarchy = "secondary",
    "density-presentation": presentation = "button",
    "density-size": size = "md",
    ...tabProps
  } = props;

  return (
    <BaseTabs.Tab
      ref={ref}
      data-dn-hierarchy={hierarchy}
      data-dn-presentation={presentation}
      data-dn-size={size}
      {...tabProps}
    />
  );
});

const TabsPanel = React.forwardRef<
  React.ComponentRef<typeof BaseTabs.Panel>,
  TabsPanelProps
>((props, ref) => {
  return <BaseTabs.Panel ref={ref} {...props} />;
});

const TabsIndicator = React.forwardRef<
  React.ComponentRef<typeof BaseTabs.Indicator>,
  TabsIndicatorProps
>((props, ref) => {
  return <BaseTabs.Indicator ref={ref} {...props} />;
});

TabsRoot.displayName = "Tabs.Root";
TabsList.displayName = "Tabs.List";
TabsTab.displayName = "Tabs.Tab";
TabsPanel.displayName = "Tabs.Panel";
TabsIndicator.displayName = "Tabs.Indicator";

export const Tabs = {
  Root: TabsRoot,
  List: TabsList,
  Tab: TabsTab,
  Panel: TabsPanel,
  Indicator: TabsIndicator,
};
