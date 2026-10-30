import { Tree, View } from "density-ui/react";

const getTreeItems = (id: string) => [
  { id, label: id, children: [{ id: `${id}-child`, label: "Child" }] },
];

export default function TreeEmphasisExample() {
  return (
    <View>
      <Tree
        aria-label="Primary tree"
        expandedIds={["primary"]}
        items={getTreeItems("primary")}
      />
      <Tree
        aria-label="Secondary tree"
        expandedIds={["secondary"]}
        items={getTreeItems("secondary")}
      />
      <Tree
        aria-label="Outline tree"
        expandedIds={["outline"]}
        items={getTreeItems("outline")}
      />
      <Tree
        aria-label="Ghost tree"
        expandedIds={["ghost"]}
        items={getTreeItems("ghost")}
      />
    </View>
  );
}
