import { Label, ListItem, View } from "density-ui/react";

export default function LabelHoverVisibilityExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <ListItem
        as="div"
        title="Release notes"
        childrenEnd={<Label hoverVisibility="hover">Edited just now</Label>}
      />
    </View>
  );
}
