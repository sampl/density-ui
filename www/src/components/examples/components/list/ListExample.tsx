import { List } from "density-ui/react";

export default function ListExample() {
  return (
    <List
      aria-label="Component docs"
      items={[
        {
          id: "button",
          kind: "link",
          label: "Button",
          href: "/docs/components/button/",
        },
        {
          id: "select",
          kind: "link",
          label: "Select",
          href: "/docs/components/select/",
        },
        {
          id: "tree",
          kind: "link",
          label: "Tree",
          href: "/docs/components/tree/",
        },
      ]}
    />
  );
}
