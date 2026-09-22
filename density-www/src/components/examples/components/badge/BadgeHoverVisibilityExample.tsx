import { Badge, ListItem, View } from "density-base-ui";

export default function BadgeHoverVisibilityExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <ListItem
        as="div"
        title="Release notes"
        childrenEnd={<Badge hoverVisibility="hover">New</Badge>}
      />
    </View>
  );
}
