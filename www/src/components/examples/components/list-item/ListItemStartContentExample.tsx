import { ListItem, View } from "density-ui/react";
import { FileText, MoreHorizontal } from "lucide-react";

export default function ListItemStartContentExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <ListItem
        title="Release notes"
        childrenEnd={<MoreHorizontal aria-hidden="true" size={16} />}
      />
      <ListItem
        title="Release notes"
        childrenStart={<FileText aria-hidden="true" size={16} />}
        childrenEnd={<MoreHorizontal aria-hidden="true" size={16} />}
      />
    </View>
  );
}
