import * as React from "react";
import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import type {
  TabsIndicatorProps as BaseTabsIndicatorProps,
  TabsListProps as BaseTabsListProps,
  TabsPanelProps as BaseTabsPanelProps,
  TabsRootProps as BaseTabsRootProps,
  TabsTabProps as BaseTabsTabProps,
} from "@base-ui/react/tabs";

import type { ButtonHierarchy } from "./Button";

export type TabsRootProps = BaseTabsRootProps;
export type TabsListProps = BaseTabsListProps;
export type TabsPanelProps = BaseTabsPanelProps;
export type TabsIndicatorProps = BaseTabsIndicatorProps;
export type TabsTabPresentation = "button";
export type TabsTabProps = BaseTabsTabProps & {
  "density-hierarchy"?: ButtonHierarchy;
  "density-presentation"?: TabsTabPresentation;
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
    ...tabProps
  } = props;

  return (
    <BaseTabs.Tab
      ref={ref}
      data-dn-hierarchy={hierarchy}
      data-dn-presentation={presentation}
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
