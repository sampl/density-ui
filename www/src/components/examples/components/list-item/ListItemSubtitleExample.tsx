import { ListItem, View } from "density-ui/react";

export default function ListItemSubtitleExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <ListItem title="Release notes" subtitle="Edited 12 minutes ago" />
      <ListItem title="Project roadmap" subtitle="Edited yesterday" />
    </View>
  );
}
