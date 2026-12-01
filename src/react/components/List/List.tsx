import * as React from "react";
import type {
  DensityColor,
  DensityGap,
  DensityPadding,
  DensitySize,
  DensityOrientation,
} from "../../../core/index";
import { ListRow, type ListRowProps } from "./ListRow";
import "./List.css";

type ListEntryPresentation = Pick<
  ListRowProps,
  | "subtitle"
  | "childrenStart"
  | "childrenEnd"
  | "active"
  | "padding"
  | "size"
  | "emphasis"
  | "depth"
  | "className"
  | "aria-current"
  | "aria-label"
  | "aria-labelledby"
  | "aria-describedby"
>;

type ListEntryContent = ListEntryPresentation & {
  id: string;
  title: React.ReactNode;
  color?: DensityColor;
  "data-selected"?: "";
};

type ListActionEntry = ListEntryContent & {
  kind: "action";
  disabled?: boolean;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  auxiliaryContent?: React.ReactNode;
};

type ListLinkEntry = ListEntryContent & {
  kind: "link";
  disabled?: boolean;
  href: string;
  target?: React.HTMLAttributeAnchorTarget;
  rel?: string;
  download?: string | boolean;
  auxiliaryContent?: React.ReactNode;
};

export type ListEntry =
  (ListEntryContent & { kind?: "static" }) | ListActionEntry | ListLinkEntry;

export type ListProps = Omit<
  React.HTMLAttributes<HTMLUListElement | HTMLOListElement>,
  "children"
> & {
  items: readonly ListEntry[];
  ordered?: boolean;
  gap?: DensityGap;
  padding?: DensityPadding;
  size?: DensitySize;
  textOrientation?: DensityOrientation;
};

const isPrimaryEntry = (
  entry: ListEntry,
): entry is ListActionEntry | ListLinkEntry =>
  entry.kind === "action" || entry.kind === "link";

const isEnabledEntry = (entry: ListEntry) =>
  isPrimaryEntry(entry) && !entry.disabled;

export function List({
  items,
  ordered = false,
  gap,
  padding = "md",
  size,
  textOrientation = "vertical",
  className,
  ...props
}: ListProps) {
  const [lastFocusedId, setLastFocusedId] = React.useState<string>();
  const primaryControls = React.useRef(new Map<string, HTMLElement>());
  const focusedControl = React.useRef<{
    id: string;
    element: HTMLElement;
  } | null>(null);
  const previousItems = React.useRef(items);
  const enabledIds = items.filter(isEnabledEntry).map(({ id }) => id);
  const tabStopId =
    lastFocusedId !== undefined && enabledIds.includes(lastFocusedId)
      ? lastFocusedId
      : enabledIds[0];

  React.useLayoutEffect(() => {
    const previous = previousItems.current;
    previousItems.current = items;
    const focused = focusedControl.current;
    if (
      !focused ||
      primaryControls.current.get(focused.id) === focused.element
    ) {
      return;
    }

    focusedControl.current = null;
    const ownerDocument = focused.element.ownerDocument;
    const activeElement = ownerDocument.activeElement;
    if (
      activeElement !== ownerDocument.body &&
      activeElement !== focused.element
    ) {
      return;
    }

    // Removed rows leave the next row at their old index. Disabled rows still
    // occupy their slot, so look past that row before falling back backward.
    const currentIndex = items.findIndex(({ id }) => id === focused.id);
    const nextIndex =
      currentIndex === -1
        ? previous.findIndex(({ id }) => id === focused.id)
        : currentIndex;
    const nextEntry =
      items.slice(nextIndex).find(isEnabledEntry) ??
      items.slice(0, nextIndex).reverse().find(isEnabledEntry);
    if (nextEntry) {
      primaryControls.current.get(nextEntry.id)?.focus();
    } else if (activeElement === focused.element) {
      focused.element.blur();
    }
  }, [items]);

  function handleNavigation(
    event: React.KeyboardEvent<HTMLElement>,
    id: string,
  ) {
    if (
      event.target !== event.currentTarget ||
      event.defaultPrevented ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey
    ) {
      return;
    }

    let nextIndex: number;
    const index = enabledIds.indexOf(id);
    switch (event.key) {
      case "ArrowDown":
        nextIndex = index + 1;
        break;
      case "ArrowUp":
        nextIndex = index - 1;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = enabledIds.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    const nextId = enabledIds[nextIndex];
    if (nextId !== undefined) {
      primaryControls.current.get(nextId)?.focus();
    }
  }

  const Root = ordered ? "ol" : "ul";
  return (
    <Root
      role="list"
      {...props}
      className={className ? `dn-base-ui-list ${className}` : "dn-base-ui-list"}
      data-dn-gap={gap}
      data-dn-padding={padding}
      data-dn-size={size}
    >
      {items.map((item) => {
        const rowProps = {
          title: item.title,
          textOrientation,
          subtitle: item.subtitle,
          childrenStart: item.childrenStart,
          childrenEnd: item.childrenEnd,
          active: item.active,
          padding: item.padding ?? padding,
          size: item.size,
          emphasis: item.emphasis,
          depth: item.depth,
          className: item.className,
          "aria-current": item["aria-current"],
          "data-dn-color": item.color,
          "data-selected": item["data-selected"],
          "aria-label": item["aria-label"],
          "aria-labelledby": item["aria-labelledby"],
          "aria-describedby": item["aria-describedby"],
        };

        if (!isPrimaryEntry(item)) {
          return <ListRow as="li" key={item.id} {...rowProps} />;
        }

        const controlProps = {
          ...rowProps,
          tabIndex: item.id === tabStopId ? 0 : -1,
          ref: (element: HTMLElement | null) => {
            if (element && !item.disabled) {
              primaryControls.current.set(item.id, element);
            } else {
              primaryControls.current.delete(item.id);
            }
          },
          onFocus: (event: React.FocusEvent<HTMLElement>) => {
            if (event.target === event.currentTarget && !item.disabled) {
              focusedControl.current = {
                id: item.id,
                element: event.currentTarget,
              };
              setLastFocusedId(item.id);
            }
          },
          onBlur: (event: React.FocusEvent<HTMLElement>) => {
            // A control becoming disabled or being removed can lose focus
            // without a destination. The layout effect restores it in that case.
            if (
              event.relatedTarget ||
              (event.currentTarget.isConnected &&
                !event.currentTarget.matches(
                  ':disabled, [aria-disabled="true"]',
                ))
            ) {
              focusedControl.current = null;
            }
          },
          onKeyDown: (event: React.KeyboardEvent<HTMLElement>) =>
            handleNavigation(event, item.id),
        };

        const control =
          item.kind === "link" ? (
            <ListRow
              as="a"
              {...controlProps}
              {...{
                href: item.disabled ? undefined : item.href,
                target: item.target,
                rel: item.rel,
                download: item.download,
              }}
              role={item.disabled ? "link" : undefined}
              aria-disabled={item.disabled || undefined}
              data-disabled={item.disabled ? "" : undefined}
            />
          ) : (
            <ListRow
              {...controlProps}
              type="button"
              disabled={item.disabled}
              onClick={item.onClick}
            />
          );

        return (
          <li
            key={item.id}
            className="dn-base-ui-list-row"
            data-dn-reveal={item.auxiliaryContent != null ? "" : undefined}
          >
            {control}
            {item.auxiliaryContent}
          </li>
        );
      })}
    </Root>
  );
}
