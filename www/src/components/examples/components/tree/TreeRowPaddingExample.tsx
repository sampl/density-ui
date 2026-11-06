import { Tree, type TreeRowPadding, View } from "density-ui/react";
import { useState } from "react";

const items = [
  { id: "pages", label: "Pages", children: [{ id: "guide", label: "Guide" }] },
];

function PaddedTree({ rowPadding }: { rowPadding: TreeRowPadding }) {
  const [expandedIds, setExpandedIds] = useState(["pages"]);
  const [selectedId, setSelectedId] = useState<string>();

  return (
    <Tree
      aria-label={`${rowPadding} row padding`}
      rowPadding={rowPadding}
      items={items}
      expandedIds={expandedIds}
      onExpandedIdsChange={setExpandedIds}
      selectedId={selectedId}
      onSelectedIdChange={setSelectedId}
      showChildHairline
    />
  );
}

export default function TreeRowPaddingExample() {
  return (
    <View>
      <PaddedTree rowPadding="none" />
      <PaddedTree rowPadding="xs" />
      <PaddedTree rowPadding="sm" />
      <PaddedTree rowPadding="md" />
      <PaddedTree rowPadding="lg" />
      <PaddedTree rowPadding="xl" />
    </View>
  );
}
