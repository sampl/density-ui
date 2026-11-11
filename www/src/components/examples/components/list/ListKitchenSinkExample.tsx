import { List } from "density-ui/react";
import { FileText, MoreHorizontal } from "lucide-react";

export default function ListKitchenSinkExample() {
  return (
    <List
      gap="md"
      items={[
        {
          id: "release",
          label: "Release notes",
          subtitle: "Edited 12 minutes ago",
          childrenStart: <FileText aria-hidden="true" size={16} />,
          childrenEnd: <MoreHorizontal aria-hidden="true" size={16} />,
        },
        {
          id: "roadmap",
          label: "Project roadmap",
          subtitle: "Edited yesterday",
          childrenStart: <FileText aria-hidden="true" size={16} />,
          childrenEnd: <MoreHorizontal aria-hidden="true" size={16} />,
        },
      ]}
    />
  );
}
