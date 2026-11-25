import { List } from "density-ui/react";

export default function ListSizeExample() {
  return (
    <List
      gap="sm"
      items={[
        {
          id: "2xs",
          title: "Product analytics",
          subtitle: "Updated 2 minutes ago",
          size: "2xs",
        },
        {
          id: "xs",
          title: "Product analytics",
          subtitle: "Updated 2 minutes ago",
          size: "xs",
        },
        {
          id: "sm",
          title: "Product analytics",
          subtitle: "Updated 2 minutes ago",
          size: "sm",
        },
        {
          id: "md",
          title: "Product analytics",
          subtitle: "Updated 2 minutes ago",
          size: "md",
        },
        {
          id: "lg",
          title: "Product analytics",
          subtitle: "Updated 2 minutes ago",
          size: "lg",
        },
        {
          id: "xl",
          title: "Product analytics",
          subtitle: "Updated 2 minutes ago",
          size: "xl",
        },
        {
          id: "2xl",
          title: "Product analytics",
          subtitle: "Updated 2 minutes ago",
          size: "2xl",
        },
        {
          id: "3xl",
          title: "Product analytics",
          subtitle: "Updated 2 minutes ago",
          size: "3xl",
        },
      ]}
    />
  );
}
