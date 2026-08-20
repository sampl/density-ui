import * as React from "react";
import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import type { TabsRootProps as BaseTabsRootProps } from "@base-ui/react/tabs";
import type {
  DensityDepth,
  DensityEmphasis,
  DensityGap,
  DensityOrientation,
  DensityPadding,
  DensitySize,
  DensityTabStyle,
} from "density-css/contract";
import "./Tabs.css";

export type TabsItem = {
  id: string;
  label: React.ReactNode;
  content?: React.ReactNode;
  disabled?: boolean;
};

export type TabsProps = Omit<
  BaseTabsRootProps,
  "children" | "defaultValue" | "onValueChange" | "orientation" | "value"
> & {
  items: TabsItem[];
  value: string;
  onValueChange?: (
    value: string,
    eventDetails: Parameters<
      NonNullable<BaseTabsRootProps["onValueChange"]>
    >[1],
  ) => void;
  emphasis?: DensityEmphasis;
  depth?: DensityDepth;
  gap?: DensityGap;
  orientation?: DensityOrientation;
  padding?: DensityPadding;
  size?: DensitySize;
  tabStyle?: DensityTabStyle;
  listProps?: Omit<React.HTMLAttributes<HTMLDivElement>, "children">;
  listRef?: React.Ref<HTMLDivElement>;
};

const getListClassName = (className: string | undefined) =>
  className ? `dn-base-ui-tabs-list ${className}` : "dn-base-ui-tabs-list";

const getRootClassName = (
  className: string | undefined,
  orientation: DensityOrientation,
  hasContent: boolean,
) =>
  [
    "dn-base-ui-tabs",
    orientation === "vertical" && "dn-base-ui-tabs-vertical",
    hasContent && "dn-base-ui-tabs-with-content",
    className,
  ]
    .filter(Boolean)
    .join(" ");

export const Tabs = React.forwardRef<
  React.ComponentRef<typeof BaseTabs.Root>,
  TabsProps
>(function Tabs(
  {
    items,
    value,
    onValueChange,
    emphasis,
    depth = "1",
    gap,
    orientation = "horizontal",
    padding,
    size,
    tabStyle = "button",
    listProps,
    listRef,
    "aria-label": ariaLabel,
    className,
    ...rootProps
  },
  ref,
) {
  const hasContent = items.some((item) => item.content != null);

  const tabList = (
    <BaseTabs.List
      ref={listRef}
      {...listProps}
      aria-label={ariaLabel ?? listProps?.["aria-label"]}
      className={getListClassName(listProps?.className)}
      data-dn-gap={gap}
      data-dn-orientation={orientation}
      data-dn-padding={padding}
      data-dn-presentation={
        tabStyle === "physical-tab" ? "physical-tabs" : undefined
      }
      data-dn-size={size}
    >
      {items.map((item) => {
        const selected = item.id === value;

        return (
          <BaseTabs.Tab
            key={item.id}
            value={item.id}
            disabled={item.disabled}
            className="dn-base-ui-tabs-tab"
            data-dn-emphasis={
              selected ? (emphasis ?? "ghost-primary") : "ghost-secondary"
            }
            data-dn-depth={
              tabStyle === "physical-tab" && selected ? depth : undefined
            }
            data-dn-presentation={tabStyle}
            data-dn-active={selected ? "" : undefined}
            data-dn-size={size}
            data-selected={selected ? "" : undefined}
          >
            <span
              className="dn-base-ui-tabs-label"
              data-dn-presentation="label"
            >
              {item.label}
            </span>
          </BaseTabs.Tab>
        );
      })}
      <BaseTabs.Indicator />
    </BaseTabs.List>
  );

  return (
    <BaseTabs.Root
      ref={ref}
      className={
        typeof className === "function"
          ? (state) =>
              getRootClassName(className(state), orientation, hasContent)
          : getRootClassName(className, orientation, hasContent)
      }
      value={value}
      onValueChange={onValueChange}
      orientation={orientation}
      {...rootProps}
      data-dn-gap={hasContent ? gap : undefined}
    >
      {tabList}
      {items.map((item) =>
        item.content != null ? (
          <BaseTabs.Panel
            key={item.id}
            className="dn-base-ui-tabs-panel"
            value={item.id}
          >
            {item.content}
          </BaseTabs.Panel>
        ) : null,
      )}
    </BaseTabs.Root>
  );
});

Tabs.displayName = "Tabs";
