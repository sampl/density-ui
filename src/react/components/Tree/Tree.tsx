import * as React from "react";
import {
  Button as AriaButton,
  Tree as AriaTree,
  TreeItem,
  TreeItemContent,
} from "react-aria-components";
import type {
  DensityDepth,
  DensityEmphasis,
  DensityRowPadding,
  DensitySize,
} from "../../../core/index";
import "../../shared/icons/supporting-icons.css";
import "./Tree.css";
import { ChevronRight } from "../../shared/icons/ChevronRight";
import { getRowPaddingStyle } from "../../shared/rowPadding";

export type TreeRowSize = DensitySize;
export type TreeRowDepth = DensityDepth;
export type TreeRowPadding = DensityRowPadding;
export type TreeEmphasis = DensityEmphasis;
export type TreeChevronPosition = "start" | "end" | "none";

export type TreeItem = {
  id: string;
  label: React.ReactNode;
  children?: TreeItem[];
  childrenStart?: React.ReactNode;
  childrenEnd?: React.ReactNode;
  disabled?: boolean;
  depth?: TreeRowDepth;
  chevronPosition?: TreeChevronPosition;
  style?: React.CSSProperties;
  onSelect?: () => void;
};

export type TreeProps = {
  "aria-label": string;
  items: TreeItem[];
  activeId?: string;
  selectedId?: string;
  expandedIds?: string[];
  onSelectedIdChange?: (selectedId: string | undefined) => void;
  onExpandedIdsChange?: (expandedIds: string[]) => void;
  rowStyle?: React.CSSProperties;
  rowPadding?: TreeRowPadding;
  emphasis?: TreeEmphasis;
  showChildHairline?: boolean;
  size?: TreeRowSize;
  className?: string;
  style?: React.CSSProperties;
};

function getTreeRowStyle(
  rowPadding: TreeRowPadding,
  rowStyle: React.CSSProperties | undefined,
  itemStyle: React.CSSProperties | undefined,
) {
  return {
    ...getRowPaddingStyle(rowPadding),
    ...rowStyle,
    ...itemStyle,
  } satisfies React.CSSProperties;
}

function isInteractiveTarget(target: EventTarget | null) {
  return (
    target instanceof Element &&
    target.closest("button, a, input, select, textarea, [role='button']") !=
      null
  );
}

function TreeRows(props: {
  items: TreeItem[];
  activeId?: string;
  expandedIds: string[];
  onExpandedIdsChange?: (expandedIds: string[]) => void;
  rowStyle?: React.CSSProperties;
  rowPadding: TreeRowPadding;
  emphasis: TreeEmphasis;
  showChildHairline?: boolean;
  size?: TreeRowSize;
  ancestorLevels: number[];
}) {
  const {
    items,
    activeId,
    expandedIds,
    onExpandedIdsChange,
    rowStyle,
    rowPadding,
    emphasis,
    showChildHairline,
    size,
    ancestorLevels,
  } = props;

  return items.map((item) => {
    const structuralLevel = ancestorLevels.length + 1;
    const railLevels = [...ancestorLevels, structuralLevel].filter(
      (level) => level > 1,
    );
    const hasChildren = Boolean(item.children?.length);
    const chevronPosition = item.chevronPosition ?? "start";
    const expanded = expandedIds.includes(item.id);
    const toggleExpansion = () => {
      if (!hasChildren || item.disabled) return;

      onExpandedIdsChange?.(
        expanded
          ? expandedIds.filter((expandedId) => expandedId !== item.id)
          : [...expandedIds, item.id],
      );
    };

    return (
      <TreeItem
        key={item.id}
        id={item.id}
        textValue={typeof item.label === "string" ? item.label : item.id}
        isDisabled={item.disabled}
        hasChildItems={hasChildren}
        // React Aria filters aria-current from TreeItem's forwarded props.
        render={
          item.id === activeId
            ? (rowProps) => <div {...rowProps} aria-current="true" />
            : undefined
        }
        className="dn-base-ui-tree-item"
      >
        <TreeItemContent>
          <div
            className="dn-base-ui-tree-row"
            data-dn-clickable=""
            data-dn-appearance="ghost"
            data-dn-emphasis={emphasis}
            data-dn-size={size}
            data-dn-depth={item.depth}
            data-dn-tree-row=""
            data-dn-row-padding={rowPadding}
            onClick={(event) => {
              if (!isInteractiveTarget(event.target)) toggleExpansion();
            }}
            style={getTreeRowStyle(rowPadding, rowStyle, item.style)}
          >
            {showChildHairline && railLevels.length > 0 ? (
              <span className="dn-base-ui-tree-rails" aria-hidden="true">
                {railLevels.map((railLevel) => (
                  <span
                    key={railLevel}
                    className="dn-base-ui-tree-rail"
                    style={
                      {
                        "--dn-tree-rail-level": railLevel,
                      } as React.CSSProperties
                    }
                  />
                ))}
              </span>
            ) : null}
            {hasChildren && chevronPosition !== "end" ? (
              <AriaButton
                slot="chevron"
                className={
                  chevronPosition === "none"
                    ? "dn-base-ui-tree-chevron dn-base-ui-tree-chevron--hidden"
                    : "dn-base-ui-tree-chevron"
                }
                aria-label={expanded ? "Collapse" : "Expand"}
              >
                {chevronPosition === "none" ? null : (
                  <ChevronRight className="dn-base-ui-tree-chevron-icon dn-supporting-icon dn-indicator-sm" />
                )}
              </AriaButton>
            ) : chevronPosition !== "none" ? (
              <span
                className="dn-base-ui-tree-chevron-spacer"
                aria-hidden="true"
              />
            ) : null}
            {item.childrenStart != null ? (
              <span
                className="dn-base-ui-tree-start dn-supporting-icon-slot"
                onClick={(event) => event.stopPropagation()}
              >
                {item.childrenStart}
              </span>
            ) : null}
            <span className="dn-base-ui-tree-label">{item.label}</span>
            {item.childrenEnd != null ? (
              <span
                className="dn-base-ui-tree-end dn-supporting-icon-slot"
                onClick={(event) => event.stopPropagation()}
              >
                {item.childrenEnd}
              </span>
            ) : null}
            {hasChildren && chevronPosition === "end" ? (
              <AriaButton
                slot="chevron"
                className="dn-base-ui-tree-chevron dn-base-ui-tree-chevron--end"
                aria-label={expanded ? "Collapse" : "Expand"}
              >
                <ChevronRight className="dn-base-ui-tree-chevron-icon dn-supporting-icon dn-indicator-sm" />
              </AriaButton>
            ) : null}
          </div>
        </TreeItemContent>
        {hasChildren ? (
          <TreeRows
            items={item.children ?? []}
            activeId={activeId}
            expandedIds={expandedIds}
            onExpandedIdsChange={onExpandedIdsChange}
            rowStyle={rowStyle}
            rowPadding={rowPadding}
            emphasis={emphasis}
            showChildHairline={showChildHairline}
            size={size}
            ancestorLevels={[...ancestorLevels, structuralLevel]}
          />
        ) : null}
      </TreeItem>
    );
  });
}

export const Tree = React.forwardRef<HTMLDivElement, TreeProps>(
  (props, ref) => {
    const {
      items,
      activeId,
      selectedId,
      expandedIds = [],
      onSelectedIdChange,
      onExpandedIdsChange,
      rowStyle,
      rowPadding = "md",
      emphasis = "primary",
      showChildHairline,
      size,
      className,
      ...treeProps
    } = props;
    const itemById = React.useMemo(
      () => new Map(flattenTreeItems(items).map((item) => [item.id, item])),
      [items],
    );

    return (
      <AriaTree
        ref={ref}
        {...treeProps}
        className={[
          "dn-base-ui-tree",
          showChildHairline && "dn-base-ui-tree--show-child-hairline",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        selectionMode="single"
        selectionBehavior="replace"
        selectedKeys={selectedId == null ? new Set() : new Set([selectedId])}
        expandedKeys={new Set(expandedIds)}
        onSelectionChange={(selection) => {
          const nextSelectedId =
            selection === "all" ? undefined : [...selection][0];
          onSelectedIdChange?.(nextSelectedId as string | undefined);
          if (nextSelectedId != null)
            itemById.get(String(nextSelectedId))?.onSelect?.();
        }}
        onExpandedChange={(nextExpandedKeys) =>
          onExpandedIdsChange?.([...nextExpandedKeys].map(String))
        }
      >
        <TreeRows
          items={items}
          activeId={activeId}
          expandedIds={expandedIds}
          onExpandedIdsChange={onExpandedIdsChange}
          rowStyle={rowStyle}
          rowPadding={rowPadding}
          emphasis={emphasis}
          showChildHairline={showChildHairline}
          size={size}
          ancestorLevels={[]}
        />
      </AriaTree>
    );
  },
);

function flattenTreeItems(items: TreeItem[]): TreeItem[] {
  return items.flatMap((item) => [
    item,
    ...flattenTreeItems(item.children ?? []),
  ]);
}

Tree.displayName = "Tree";
