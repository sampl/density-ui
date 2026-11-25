import { Badge, Button, List } from "density-ui/react";

export default function ListHoverVisibilityExample() {
  return (
    <List
      gap="md"
      items={[
        {
          id: "release",
          title: "Release notes",
          childrenEnd: (
            <>
              <Badge hoverVisibility="not-hover">New</Badge>
              <Button
                aria-label="View release notes"
                hoverVisibility="hover"
                size="sm"
                type="button"
              >
                View
              </Button>
            </>
          ),
        },
        {
          id: "roadmap",
          title: "Project roadmap",
          childrenEnd: (
            <>
              <Badge hoverVisibility="not-hover">Updated</Badge>
              <Button
                aria-label="View project roadmap"
                hoverVisibility="hover"
                size="sm"
                type="button"
              >
                View
              </Button>
            </>
          ),
        },
      ]}
    />
  );
}
