import { Tree } from "density-ui/react";
import { useState } from "react";

export default function TreeHairlineExample() {
  const [expandedIds, setExpandedIds] = useState(["src", "components"]);
  const [selectedId, setSelectedId] = useState<string>();

  return (
    <Tree
      aria-label="Nested project files"
      expandedIds={expandedIds}
      onExpandedIdsChange={setExpandedIds}
      selectedId={selectedId}
      onSelectedIdChange={setSelectedId}
      showChildHairline
      items={[
        {
          id: "src",
          label: "src",
          children: [
            {
              id: "components",
              label: "components",
              children: [
                { id: "tree", label: "Tree.tsx" },
                { id: "button", label: "Button.tsx" },
              ],
            },
            { id: "index", label: "index.ts" },
          ],
        },
        { id: "package", label: "package.json" },
      ]}
    />
  );
}
