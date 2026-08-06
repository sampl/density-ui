import * as React from "react";
import type {
  DensityEmphasis,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";
import { Accordion } from "./Accordion";
import type {
  AccordionItemProps,
  AccordionPanelProps,
  AccordionRootProps,
  AccordionTriggerProps,
} from "./Accordion";

export type TreeRootProps = AccordionRootProps;
export type TreeItemProps = AccordionItemProps;
export type TreeContentProps = AccordionPanelProps;
export type TreeRowEmphasis = DensityEmphasis;
export type TreeRowPresentation = Extract<DensityPresentation, "button">;
export type TreeRowSize = DensitySize;
export type TreeTriggerProps = Omit<AccordionTriggerProps, "style"> & {
  active?: boolean;
  level?: number;
  style?: React.CSSProperties;
};
export type TreeLeafProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  active?: boolean;
  level?: number;
  "density-emphasis"?: TreeRowEmphasis;
  "density-presentation"?: TreeRowPresentation;
  "density-size"?: TreeRowSize;
};

function getTreeRowStyle(
  level: number | undefined,
  style: React.CSSProperties | undefined,
) {
  if (level === undefined) {
    return style;
  }

  return {
    paddingInlineStart: `calc(0.5rem + ${level} * 0.75rem)`,
    ...style,
  };
}

const TreeRoot = React.forwardRef<
  React.ComponentRef<typeof Accordion.Root>,
  TreeRootProps
>((props, ref) => {
  return <Accordion.Root ref={ref} {...props} />;
});

const TreeItem = React.forwardRef<
  React.ComponentRef<typeof Accordion.Item>,
  TreeItemProps
>((props, ref) => {
  return <Accordion.Item ref={ref} {...props} />;
});

const TreeTrigger = React.forwardRef<
  React.ComponentRef<typeof Accordion.Trigger>,
  TreeTriggerProps
>((props, ref) => {
  const {
    active = false,
    level,
    style,
    "density-emphasis": emphasis = "ghost",
    "density-presentation": presentation = "button",
    "density-size": size = "sm",
    ...triggerProps
  } = props;

  return (
    <Accordion.Trigger
      ref={ref}
      density-emphasis={emphasis}
      density-presentation={presentation}
      density-size={size}
      data-dn-tree-row=""
      data-dn-tree-level={level}
      data-selected={active ? "" : undefined}
      aria-current={active ? "page" : undefined}
      style={getTreeRowStyle(level, style)}
      {...triggerProps}
    />
  );
});

const TreeContent = React.forwardRef<
  React.ComponentRef<typeof Accordion.Panel>,
  TreeContentProps
>((props, ref) => {
  return <Accordion.Panel ref={ref} {...props} />;
});

const TreeLeaf = React.forwardRef<HTMLButtonElement, TreeLeafProps>(
  (props, ref) => {
    const {
      active = false,
      level,
      style,
      "density-emphasis": emphasis = "ghost",
      "density-presentation": presentation = "button",
      "density-size": size = "sm",
      ...leafProps
    } = props;

    return (
      <button
        ref={ref}
        data-dn-emphasis={emphasis}
        data-dn-presentation={presentation}
        data-dn-size={size}
        data-dn-tree-row=""
        data-dn-tree-level={level}
        data-selected={active ? "" : undefined}
        aria-current={active ? "page" : undefined}
        style={getTreeRowStyle(level, style)}
        {...leafProps}
      />
    );
  },
);

TreeRoot.displayName = "Tree.Root";
TreeItem.displayName = "Tree.Item";
TreeTrigger.displayName = "Tree.Trigger";
TreeContent.displayName = "Tree.Content";
TreeLeaf.displayName = "Tree.Leaf";

export const Tree = {
  Root: TreeRoot,
  Item: TreeItem,
  Trigger: TreeTrigger,
  Content: TreeContent,
  Leaf: TreeLeaf,
};
