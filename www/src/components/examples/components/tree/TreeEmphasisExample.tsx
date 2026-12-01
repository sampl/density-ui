import { Tree, type TreeProps, View } from "density-ui/react";
import { useState } from "react";

function EmphasizedTree({ emphasis }: Pick<TreeProps, "emphasis">) {
  const [expandedIds, setExpandedIds] = useState(["pages"]);
  const [selectedId, setSelectedId] = useState<string | undefined>("guide");

  return (
    <Tree
      aria-label={`${emphasis} tree`}
      emphasis={emphasis}
      items={[
        {
          id: "pages",
          label: `${emphasis}`,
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
    <View padding="md">
      <EmphasizedTree emphasis="primary" />
      <EmphasizedTree emphasis="secondary" />
      <EmphasizedTree emphasis="tertiary" />
    </View>
  );
}
