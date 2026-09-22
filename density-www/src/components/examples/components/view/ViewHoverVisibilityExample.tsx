import { Label, ListItem, View } from "density-base-ui";

export default function ViewHoverVisibilityExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <ListItem
        as="div"
        title="Release notes"
        childrenEnd={
          <View hoverVisibility="hover" padding={false}>
            <Label>View details</Label>
          </View>
        }
      />
    </View>
  );
}
