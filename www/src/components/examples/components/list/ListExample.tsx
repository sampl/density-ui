import { List } from "density-ui/react";

export default function ListExample() {
  return (
    <List
      aria-label="Component docs"
      items={[
        {
          id: "button",
          kind: "link",
          title: "Button",
          href: "/docs/components/button/",
        },
        {
          id: "select",
          kind: "link",
          title: "Select",
          href: "/docs/components/select/",
        },
        {
          id: "tree",
          kind: "link",
          title: "Tree",
          href: "/docs/components/tree/",
        },
      ]}
    />
  );
}
