import { List } from "density-ui/react";

export default function ListSubtitleExample() {
  return (
    <List
      gap="md"
      items={[
        {
          id: "release",
          title: "Release notes",
          subtitle: "Edited 12 minutes ago",
        },
        {
          id: "roadmap",
          title: "Project roadmap",
          subtitle: "Edited yesterday",
        },
      ]}
    />
  );
}
