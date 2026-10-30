import { ListItem, View } from "density-ui/react";
import { FileText, MoreHorizontal } from "lucide-react";

export default function ListItemKitchenSinkExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <ListItem
        as="div"
        title="Release notes"
        subtitle="Edited 12 minutes ago"
        childrenStart={<FileText aria-hidden="true" size={16} />}
        childrenEnd={<MoreHorizontal aria-hidden="true" size={16} />}
      />
      <ListItem
        as="div"
        title="Project roadmap"
        subtitle="Edited yesterday"
        childrenStart={<FileText aria-hidden="true" size={16} />}
        childrenEnd={<MoreHorizontal aria-hidden="true" size={16} />}
      />
    </View>
  );
}
