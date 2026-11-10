import { ListItem, View } from "density-ui/react";

export default function ListItemEmphasisExample() {
  return (
    <View gap="sm" padding={false}>
      <ListItem emphasis="primary" title="Primary" />
      <ListItem emphasis="secondary" title="Secondary" />
      <ListItem emphasis="tertiary" title="Tertiary" />
    </View>
  );
}
