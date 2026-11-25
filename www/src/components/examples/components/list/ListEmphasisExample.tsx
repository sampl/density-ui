import { List } from "density-ui/react";

export default function ListEmphasisExample() {
  return (
    <List
      gap="sm"
      items={[
        { id: "primary", title: "Primary", emphasis: "primary" },
        { id: "secondary", title: "Secondary", emphasis: "secondary" },
        { id: "tertiary", title: "Tertiary", emphasis: "tertiary" },
      ]}
    />
  );
}
