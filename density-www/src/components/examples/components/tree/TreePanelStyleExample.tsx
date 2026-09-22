import { Tree } from "density-base-ui";
const items = [
  {
    id: "src",
    label: "src",
    children: [
      {
        id: "components",
        label: "components",
        children: [{ id: "index", label: "index.ts" }],
      },
    ],
  },
];
export default function TreePanelStyleExample() {
  return (
    <Tree
      aria-label="Project files"
      items={items}
      expandedIds={["src", "components"]}
    />
  );
}
