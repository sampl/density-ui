import { Tree, type TreeEmphasis, View } from "density-ui/react";
import { useState } from "react";

function EmphasizedTree({ emphasis }: { emphasis: TreeEmphasis }) {
  const [expandedIds, setExpandedIds] = useState(["pages"]);
  const [selectedId, setSelectedId] = useState<string | undefined>("guide");

  return (
    <Tree
      aria-label={`${emphasis} tree`}
      emphasis={emphasis}
      items={[
        {
          id: "pages",
          label: emphasis,
          children: [{ id: "guide", label: "Guide" }],
        },
      ]}
      expandedIds={expandedIds}
      onExpandedIdsChange={setExpandedIds}
      selectedId={selectedId}
      onSelectedIdChange={setSelectedId}
    />
  );
}

export default function TreeEmphasisExample() {
  return (
    <View>
      <EmphasizedTree emphasis="primary" />
      <EmphasizedTree emphasis="secondary" />
      <EmphasizedTree emphasis="outline" />
      <EmphasizedTree emphasis="ghost-primary" />
      <EmphasizedTree emphasis="ghost-secondary" />
      <EmphasizedTree emphasis="ghost-tertiary" />
    </View>
  );
}
