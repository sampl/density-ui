import { Button, List } from "density-ui/react";

export default function ButtonHoverVisibilityExample() {
  return (
    <List
      items={[
        {
          id: "release",
          title: "Release notes",
          childrenEnd: (
            <Button hoverVisibility="hover" size="sm" type="button">
              View
            </Button>
          ),
        },
      ]}
    />
  );
}
