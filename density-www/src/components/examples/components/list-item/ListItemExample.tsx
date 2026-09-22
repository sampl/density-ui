import { ListItem, View } from "density-base-ui";

export default function ListItemExample() {
  return (
    <View gap="sm">
      <ListItem title="Release notes" />
      <ListItem title="Project roadmap" />
      <ListItem title="Team decisions" />
    </View>
  );
}
