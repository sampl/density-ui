import { Tree } from "density-base-ui";
import { useState } from "react";

const items = [
  {
    id: "src",
    label: "src",
    children: [{ id: "index", label: "index.ts" }],
  },
  { id: "docs", label: "docs" },
];
export default function TreeRowStyleExample() {
  const [expandedIds, setExpandedIds] = useState(["src"]);
  const [selectedId, setSelectedId] = useState<string>();

  return (
    <Tree
      aria-label="Project files"
      expandedIds={expandedIds}
      onExpandedIdsChange={setExpandedIds}
      selectedId={selectedId}
      onSelectedIdChange={setSelectedId}
      items={items}
      rowStyle={{ paddingBlock: "0.25rem" }}
    />
  );
}
