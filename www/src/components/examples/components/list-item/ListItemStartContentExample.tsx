import { ListItem, View } from "density-ui/react";
import { FileText } from "lucide-react";

export default function ListItemStartContentExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <ListItem
        title="Release notes"
        childrenStart={<FileText aria-hidden="true" size={16} />}
      />
      <ListItem
        title="Project roadmap"
        childrenStart={<FileText aria-hidden="true" size={16} />}
      />
    </View>
  );
}
