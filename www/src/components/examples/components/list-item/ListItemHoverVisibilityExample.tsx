import { Badge, Button, ListItem, View } from "density-ui/react";

export default function ListItemHoverVisibilityExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <ListItem
        as="div"
        title="Release notes"
        childrenEnd={
          <>
            <Badge hoverVisibility="not-hover">New</Badge>
            <Button hoverVisibility="hover" size="sm" type="button">
              View
            </Button>
          </>
        }
      />
      <ListItem
        as="div"
        title="Project roadmap"
        childrenEnd={
          <>
            <Badge hoverVisibility="not-hover">Updated</Badge>
            <Button hoverVisibility="hover" size="sm" type="button">
              View
            </Button>
          </>
        }
      />
    </View>
  );
}
