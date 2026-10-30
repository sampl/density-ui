import { ListItem, View } from "density-ui/react";

export default function ListItemExample() {
  return (
    <View gap="sm">
      <ListItem title="Release notes" />
      <ListItem title="Project roadmap" />
      <ListItem title="Team decisions" />
    </View>
  );
}
