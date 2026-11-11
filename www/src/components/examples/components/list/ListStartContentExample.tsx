import { List } from "density-ui/react";
import { FileText, MoreHorizontal } from "lucide-react";

export default function ListStartContentExample() {
  return (
    <List
      gap="md"
      items={[
        {
          id: "without-icon",
          label: "Release notes",
          childrenEnd: <MoreHorizontal aria-hidden="true" size={16} />,
        },
        {
          id: "with-icon",
          label: "Release notes",
          childrenStart: <FileText aria-hidden="true" size={16} />,
          childrenEnd: <MoreHorizontal aria-hidden="true" size={16} />,
        },
      ]}
    />
  );
}
