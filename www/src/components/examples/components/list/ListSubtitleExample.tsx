import { List } from "density-ui/react";

export default function ListSubtitleExample() {
  return (
    <List
      gap="md"
      items={[
        {
          id: "release",
          label: "Release notes",
          subtitle: "Edited 12 minutes ago",
        },
        {
          id: "roadmap",
          label: "Project roadmap",
          subtitle: "Edited yesterday",
        },
      ]}
    />
  );
}
