import { List, Text } from "density-ui/react";

export default function TextHoverVisibilityExample() {
  return (
    <List
      items={[
        {
          id: "release",
          title: "Release notes",
          childrenEnd: <Text hoverVisibility="hover">Edited just now</Text>,
        },
      ]}
    />
  );
}
