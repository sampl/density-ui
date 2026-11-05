import { Text, ListItem, View } from "density-ui/react";

export default function ViewHoverVisibilityExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <ListItem
        as="div"
        title="Release notes"
        childrenEnd={
          <View hoverVisibility="hover" padding={false}>
            <Text>View details</Text>
          </View>
        }
      />
    </View>
  );
}
