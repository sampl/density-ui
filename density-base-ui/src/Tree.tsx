import * as React from "react";
import { Accordion as BaseAccordion } from "@base-ui/react/accordion";
import type {
  DensityEmphasis,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";

export type TreeRowEmphasis = DensityEmphasis;
export type TreeRowPresentation = Extract<DensityPresentation, "button">;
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
  "density-emphasis"?: TreeRowEmphasis;
  "density-presentation"?: TreeRowPresentation;
  "density-size"?: TreeRowSize;
};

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
  densityPresentation: TreeRowPresentation;
  densitySize: TreeRowSize;
}) {
  const {
    items,
    level,
    rowStyle,
    panelStyle,
    renderItem,
    densityEmphasis,
    densityPresentation,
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
            <button
              key={item.id}
              type="button"
              disabled={item.disabled}
              data-dn-emphasis={densityEmphasis}
              data-dn-presentation={densityPresentation}
              data-dn-size={densitySize}
              data-dn-tree-row=""
              data-dn-tree-level={level}
              data-selected={item.active ? "" : undefined}
              aria-current={item.active ? "page" : undefined}
              style={getTreeRowStyle(level, rowStyle, item.style)}
              onClick={item.onSelect}
            >
              {content}
            </button>
          );
        }

        return (
          <BaseAccordion.Item
            key={item.id}
            value={item.id}
            disabled={item.disabled}
          >
            <BaseAccordion.Header>
              <BaseAccordion.Trigger
                data-dn-emphasis={densityEmphasis}
                data-dn-presentation={densityPresentation}
                data-dn-size={densitySize}
                data-dn-tree-row=""
                data-dn-tree-level={level}
                data-selected={item.active ? "" : undefined}
                aria-current={item.active ? "page" : undefined}
                style={getTreeRowStyle(level, rowStyle, item.style)}
              >
                {content}
              </BaseAccordion.Trigger>
            </BaseAccordion.Header>
            <BaseAccordion.Panel style={panelStyle}>
              <TreeRows
                items={item.children ?? []}
                level={level + 1}
                rowStyle={rowStyle}
                panelStyle={panelStyle}
                renderItem={renderItem}
                densityEmphasis={densityEmphasis}
                densityPresentation={densityPresentation}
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
    "density-emphasis": emphasis = "ghost",
    "density-presentation": presentation = "button",
    "density-size": size = "sm",
    ...rootProps
  } = props;

  return (
    <BaseAccordion.Root ref={ref} {...rootProps}>
      <TreeRows
        items={items}
        level={0}
        rowStyle={rowStyle}
        panelStyle={panelStyle}
        renderItem={renderItem}
        densityEmphasis={emphasis}
        densityPresentation={presentation}
        densitySize={size}
      />
    </BaseAccordion.Root>
  );
});

Tree.displayName = "Tree";
