import * as React from "react";
import { Accordion as BaseAccordion } from "@base-ui/react/accordion";
import type { DensityEmphasis, DensitySize } from "density-css/contract";
import { ListItem } from "./ListItem";

export type TreeRowEmphasis = DensityEmphasis;
export type TreeRowSize = DensitySize;

export type TreeItem = {
  id: string;
  label: React.ReactNode;
  active?: boolean;
  disabled?: boolean;
  style?: React.CSSProperties;
  children?: TreeItem[];
  onSelect?: () => void;
};

export type TreeProps = Omit<
  React.ComponentPropsWithoutRef<typeof BaseAccordion.Root>,
  "children"
> & {
  items: TreeItem[];
  rowStyle?: React.CSSProperties;
  panelStyle?: React.CSSProperties;
  renderItem?: (
    item: TreeItem,
    state: { level: number; branch: boolean },
  ) => React.ReactNode;
  emphasis?: TreeRowEmphasis;
  size?: TreeRowSize;
};

const treeStackStyle = {
  display: "grid",
} satisfies React.CSSProperties;

function getTreeRowStyle(
  level: number,
  rowStyle: React.CSSProperties | undefined,
  itemStyle: React.CSSProperties | undefined,
) {
  return {
    paddingInlineStart: `calc(0.5rem + ${level} * 0.75rem)`,
    ...rowStyle,
    ...itemStyle,
  } satisfies React.CSSProperties;
}

function TreeRows(props: {
  items: TreeItem[];
  level: number;
  rowStyle?: React.CSSProperties;
  panelStyle?: React.CSSProperties;
  renderItem?: TreeProps["renderItem"];
  densityEmphasis: TreeRowEmphasis;
  densitySize: TreeRowSize;
}) {
  const {
    items,
    level,
    rowStyle,
    panelStyle,
    renderItem,
    densityEmphasis,
    densitySize,
  } = props;

  return (
    <>
      {items.map((item) => {
        const branch = Boolean(item.children?.length);
        const content = renderItem
          ? renderItem(item, { level, branch })
          : item.label;

        if (!branch) {
          return (
            <ListItem
              key={item.id}
              as="button"
              type="button"
              title={content}
              disabled={item.disabled}
              emphasis={densityEmphasis}
              size={densitySize}
              data-dn-tree-row=""
              data-dn-tree-level={level}
              data-selected={item.active ? "" : undefined}
              aria-current={item.active ? "page" : undefined}
              style={getTreeRowStyle(level, rowStyle, item.style)}
              onClick={item.onSelect}
            />
          );
        }

        return (
          <BaseAccordion.Item
            key={item.id}
            value={item.id}
            disabled={item.disabled}
          >
            <BaseAccordion.Header>
              <ListItem
                as={BaseAccordion.Trigger}
                title={content}
                emphasis={densityEmphasis}
                size={densitySize}
                data-dn-tree-row=""
                data-dn-tree-level={level}
                data-selected={item.active ? "" : undefined}
                aria-current={item.active ? "page" : undefined}
                style={getTreeRowStyle(level, rowStyle, item.style)}
              />
            </BaseAccordion.Header>
            <BaseAccordion.Panel style={{ ...treeStackStyle, ...panelStyle }}>
              <TreeRows
                items={item.children ?? []}
                level={level + 1}
                rowStyle={rowStyle}
                panelStyle={panelStyle}
                renderItem={renderItem}
                densityEmphasis={densityEmphasis}
                densitySize={densitySize}
              />
            </BaseAccordion.Panel>
          </BaseAccordion.Item>
        );
      })}
    </>
  );
}

export const Tree = React.forwardRef<
  React.ComponentRef<typeof BaseAccordion.Root>,
  TreeProps
>((props, ref) => {
  const {
    items,
    rowStyle,
    panelStyle,
    renderItem,
    emphasis: emphasis = "ghost",
    size: size = "sm",
    style,
    ...rootProps
  } = props;

  return (
    <BaseAccordion.Root
      ref={ref}
      style={{ ...treeStackStyle, ...style }}
      {...rootProps}
    >
      <TreeRows
        items={items}
        level={0}
        rowStyle={rowStyle}
        panelStyle={panelStyle}
        renderItem={renderItem}
        densityEmphasis={emphasis}
        densitySize={size}
      />
    </BaseAccordion.Root>
  );
});

Tree.displayName = "Tree";
