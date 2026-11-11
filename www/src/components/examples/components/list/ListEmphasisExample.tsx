import { List } from "density-ui/react";

export default function ListEmphasisExample() {
  return (
    <List
      gap="sm"
      items={[
        { id: "primary", label: "Primary", emphasis: "primary" },
        { id: "secondary", label: "Secondary", emphasis: "secondary" },
        { id: "tertiary", label: "Tertiary", emphasis: "tertiary" },
      ]}
    />
  );
}
