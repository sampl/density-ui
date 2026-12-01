import { Tree, type TreePadding, View } from "density-ui/react";
import { useState } from "react";

const items = [
  { id: "pages", label: "Pages", children: [{ id: "guide", label: "Guide" }] },
];

function PaddedTree({ padding }: { padding: TreePadding }) {
  const [expandedIds, setExpandedIds] = useState(["pages"]);
  const [selectedId, setSelectedId] = useState<string>();

  return (
    <Tree
      aria-label={`${padding} row padding`}
      padding={padding}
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
    <View padding="md">
      <PaddedTree padding="none" />
      <PaddedTree padding="sm" />
      <PaddedTree padding="md" />
      <PaddedTree padding="lg" />
    </View>
  );
}
