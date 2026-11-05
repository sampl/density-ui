import { Text, ListItem, View } from "density-ui/react";

export default function TextHoverVisibilityExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <ListItem
        as="div"
        title="Release notes"
        childrenEnd={<Text hoverVisibility="hover">Edited just now</Text>}
      />
    </View>
  );
}
