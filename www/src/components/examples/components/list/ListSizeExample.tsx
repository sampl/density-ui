import { List } from "density-ui/react";

export default function ListSizeExample() {
  return (
    <List
      gap="sm"
      items={[
        {
          id: "2xs",
          label: "Product analytics",
          subtitle: "Updated 2 minutes ago",
          size: "2xs",
        },
        {
          id: "xs",
          label: "Product analytics",
          subtitle: "Updated 2 minutes ago",
          size: "xs",
        },
        {
          id: "sm",
          label: "Product analytics",
          subtitle: "Updated 2 minutes ago",
          size: "sm",
        },
        {
          id: "md",
          label: "Product analytics",
          subtitle: "Updated 2 minutes ago",
          size: "md",
        },
        {
          id: "lg",
          label: "Product analytics",
          subtitle: "Updated 2 minutes ago",
          size: "lg",
        },
        {
          id: "xl",
          label: "Product analytics",
          subtitle: "Updated 2 minutes ago",
          size: "xl",
        },
        {
          id: "2xl",
          label: "Product analytics",
          subtitle: "Updated 2 minutes ago",
          size: "2xl",
        },
        {
          id: "3xl",
          label: "Product analytics",
          subtitle: "Updated 2 minutes ago",
          size: "3xl",
        },
      ]}
    />
  );
}
