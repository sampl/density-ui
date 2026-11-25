import { Badge, List } from "density-ui/react";

export default function BadgeHoverVisibilityExample() {
  return (
    <List
      items={[
        {
          id: "release",
          title: "Release notes",
          childrenEnd: <Badge hoverVisibility="hover">New</Badge>,
        },
      ]}
    />
  );
}
