import { Badge, List } from "density-ui/react";

export default function BadgeHoverVisibilityExample() {
  return (
    <List
      items={[
        {
          id: "release",
          label: "Release notes",
          childrenEnd: <Badge hoverVisibility="hover">New</Badge>,
        },
      ]}
    />
  );
}
