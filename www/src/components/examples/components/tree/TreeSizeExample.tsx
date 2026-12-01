import { Tree, type TreeRowSize, View } from "density-ui/react";
import { useState } from "react";

const getTreeItems = (id: string) => [
  { id, label: id, children: [{ id: `${id}-child`, label: "Child" }] },
];

function InteractiveTreeSizeExample({ size }: { size: TreeRowSize }) {
  const [expandedIds, setExpandedIds] = useState<string[]>([size]);
  const [selectedId, setSelectedId] = useState<string>();

  return (
    <Tree
      aria-label={`${size} tree`}
      size={size}
      expandedIds={expandedIds}
      onExpandedIdsChange={setExpandedIds}
      selectedId={selectedId}
      onSelectedIdChange={setSelectedId}
      items={getTreeItems(size)}
    />
  );
}

export default function TreeSizeExample() {
  return (
    <View padding="md">
      <InteractiveTreeSizeExample size="2xs" />
      <InteractiveTreeSizeExample size="xs" />
      <InteractiveTreeSizeExample size="sm" />
      <InteractiveTreeSizeExample size="md" />
      <InteractiveTreeSizeExample size="lg" />
      <InteractiveTreeSizeExample size="xl" />
      <InteractiveTreeSizeExample size="2xl" />
      <InteractiveTreeSizeExample size="3xl" />
    </View>
  );
}
