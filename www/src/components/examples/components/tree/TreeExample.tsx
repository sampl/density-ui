import { Tree } from "density-ui/react";
import { useState } from "react";

export default function TreeExample() {
  const [expandedIds, setExpandedIds] = useState(["src"]);
  const [selectedId, setSelectedId] = useState<string>();

  return (
    <Tree
      aria-label="Project files"
      expandedIds={expandedIds}
      onExpandedIdsChange={setExpandedIds}
      selectedId={selectedId}
      onSelectedIdChange={setSelectedId}
      items={[
        {
          id: "src",
          label: "src",
          children: [
            { id: "readme", label: "README.md" },
            { id: "index", label: "index.ts" },
          ],
        },
        { id: "package", label: "package.json" },
      ]}
    />
  );
}
