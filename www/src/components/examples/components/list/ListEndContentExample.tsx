import { List } from "density-ui/react";
import { MoreHorizontal } from "lucide-react";

export default function ListEndContentExample() {
  return (
    <List
      gap="md"
      items={[
        {
          id: "release",
          label: "Release notes",
          childrenEnd: <MoreHorizontal aria-hidden="true" size={16} />,
        },
        {
          id: "roadmap",
          label: "Project roadmap",
          childrenEnd: <MoreHorizontal aria-hidden="true" size={16} />,
        },
      ]}
    />
  );
}
