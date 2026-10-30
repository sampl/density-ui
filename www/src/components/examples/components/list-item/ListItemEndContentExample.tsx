import { ListItem, View } from "density-ui/react";
import { MoreHorizontal } from "lucide-react";

export default function ListItemEndContentExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <ListItem
        title="Release notes"
        childrenEnd={<MoreHorizontal aria-hidden="true" size={16} />}
      />
      <ListItem
        title="Project roadmap"
        childrenEnd={<MoreHorizontal aria-hidden="true" size={16} />}
      />
    </View>
  );
}
