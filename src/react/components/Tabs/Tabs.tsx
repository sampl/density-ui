import * as React from "react";
import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import type { TabsRootProps as BaseTabsRootProps } from "@base-ui/react/tabs";
import type {
  DensityDepth,
  DensityAppearance,
  DensityEmphasis,
  DensityGap,
  DensityOrientation,
  DensityPadding,
  DensityRadius,
  DensitySize,
} from "../../../core/index";
import "./Tabs.css";
import { Close } from "../Close/Close";
import { ScrollArea } from "../ScrollArea/ScrollArea";

export type TabsItem = {
  id: string;
  label: React.ReactNode;
  childrenStart?: React.ReactNode;
  childrenEnd?: React.ReactNode;
  content?: React.ReactNode;
  disabled?: boolean;
  dismissable?: boolean;
};

export type TabsTabStyle = "button" | "block" | "underline" | "well";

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
  appearance?: DensityAppearance;
  emphasis?: DensityEmphasis;
  equalWidth?: boolean | { maxWidth: string };
  depth?: DensityDepth;
  gap?: DensityGap;
  orientation?: DensityOrientation;
  padding?: DensityPadding;
  radius?: DensityRadius;
  scrollable?: boolean;
  size?: DensitySize;
  tabStyle?: TabsTabStyle;
  listProps?: Omit<React.HTMLAttributes<HTMLDivElement>, "children">;
  listRef?: React.Ref<HTMLDivElement>;
  listWrapper?: (list: React.ReactNode) => React.ReactNode;
  onItemDismiss?: (id: string) => void;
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

const getTabClassName = (item: TabsItem) =>
  [
    "dn-base-ui-tabs-tab",
    item.childrenStart != null && "dn-base-ui-tabs-tab-has-start",
    item.childrenEnd != null && "dn-base-ui-tabs-tab-has-end",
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
    appearance = "ghost",
    emphasis,
    equalWidth = false,
    depth,
    gap,
    orientation = "horizontal",
    padding = "md",
    radius,
    scrollable = true,
    size,
    tabStyle = "button",
    listProps,
    listRef,
    listWrapper,
    onItemDismiss,
    "aria-label": ariaLabel,
    className,
    ...rootProps
  },
  ref,
) {
  const hasContent = items.some((item) => item.content != null);
  const resolvedDepth = depth ?? (tabStyle === "well" ? -1 : 0);
  const shareWidth = orientation === "horizontal" && Boolean(equalWidth);
  const itemWidthStyle =
    shareWidth && typeof equalWidth === "object"
      ? { maxWidth: equalWidth.maxWidth }
      : undefined;
  const tabRadius =
    radius ?? (tabStyle === "button" || tabStyle === "well" ? "sm" : "none");

  const tabList = (
    <BaseTabs.List
      ref={listRef}
      {...listProps}
      aria-label={ariaLabel ?? listProps?.["aria-label"]}
      className={getListClassName(listProps?.className)}
      data-dn-gap={gap}
      data-dn-depth={tabStyle === "well" ? resolvedDepth : undefined}
      data-dn-radius={tabStyle === "well" ? "md" : undefined}
      data-dn-orientation={orientation}
      data-dn-tabs-equal-width={shareWidth ? "" : undefined}
      data-dn-tabs-style={tabStyle}
      data-dn-size={size}
    >
      {items.map((item) => {
        const selected = item.id === value;
        const tabAppearance = selected ? appearance : "ghost";
        const tabEmphasis = selected ? (emphasis ?? "primary") : "secondary";

        return (
          <div
            className="dn-base-ui-tabs-item"
            data-dn-clickable={item.dismissable ? "" : undefined}
            data-dn-depth={
              item.dismissable && tabStyle === "block" && selected
                ? resolvedDepth
                : undefined
            }
            data-dn-appearance={item.dismissable ? tabAppearance : undefined}
            data-dn-emphasis={item.dismissable ? tabEmphasis : undefined}
            data-dn-radius={
              tabStyle === "well" ||
              (item.dismissable &&
                (tabStyle === "button" || radius !== undefined))
                ? tabRadius
                : undefined
            }
            data-dn-tabs-style={item.dismissable ? tabStyle : undefined}
            data-selected={item.dismissable && selected ? "" : undefined}
            key={item.id}
            style={itemWidthStyle}
          >
            <BaseTabs.Tab
              value={item.id}
              disabled={item.disabled}
              className={getTabClassName(item)}
              data-dn-appearance={item.dismissable ? undefined : tabAppearance}
              data-dn-emphasis={item.dismissable ? undefined : tabEmphasis}
              data-dn-depth={
                item.dismissable
                  ? undefined
                  : tabStyle === "block" && selected
                    ? resolvedDepth
                    : undefined
              }
              data-dn-clickable={item.dismissable ? undefined : ""}
              data-dn-radius={
                tabStyle === "well"
                  ? tabRadius
                  : item.dismissable
                    ? "none"
                    : tabRadius
              }
              data-dn-tabs-style={tabStyle}
              data-dn-active={selected ? "" : undefined}
              data-dn-size={size}
              data-dn-padding={padding}
              data-selected={
                item.dismissable ? undefined : selected ? "" : undefined
              }
            >
              {item.childrenStart != null ? (
                <span className="dn-base-ui-tabs-start">
                  {item.childrenStart}
                </span>
              ) : null}
              <span
                className="dn-base-ui-tabs-label"
                data-dn-tabs-label-title={
                  typeof item.label === "string" ||
                  typeof item.label === "number"
                    ? ""
                    : undefined
                }
              >
                {item.label}
              </span>
              {item.childrenEnd != null ? (
                <span className="dn-base-ui-tabs-end">{item.childrenEnd}</span>
              ) : null}
            </BaseTabs.Tab>
            {item.dismissable ? (
              <Close
                className="dn-base-ui-tabs-dismiss"
                appearance="ghost"
                emphasis="secondary"
                size={size}
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  onItemDismiss?.(item.id);
                }}
              />
            ) : null}
          </div>
        );
      })}
      <BaseTabs.Indicator
        data-selected={tabStyle === "well" ? "" : undefined}
        data-dn-clickable={tabStyle === "well" ? "" : undefined}
        data-dn-appearance={tabStyle === "well" ? appearance : undefined}
        data-dn-radius={tabStyle === "well" ? tabRadius : undefined}
        data-dn-shadow={tabStyle === "well" ? "xs" : undefined}
        data-dn-emphasis={
          tabStyle === "well" ? (emphasis ?? "primary") : undefined
        }
        className={
          tabStyle === "well" ? "dn-base-ui-tabs-well-indicator" : undefined
        }
        data-dn-dismissable={
          tabStyle === "well" &&
          items.some((item) => item.id === value && item.dismissable)
            ? ""
            : undefined
        }
      />
    </BaseTabs.List>
  );

  const listRegion = scrollable ? (
    <ScrollArea
      className="dn-base-ui-tabs-scroll-area"
      orientation={orientation}
      scrollbarVisibility="none"
      showFades
      fadeDepth={resolvedDepth}
    >
      {tabList}
    </ScrollArea>
  ) : (
    tabList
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
      {listWrapper ? (
        <div className="dn-base-ui-tabs-list-wrapper">
          {listWrapper(listRegion)}
        </div>
      ) : (
        listRegion
      )}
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
