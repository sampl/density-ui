import { Breadcrumb, View } from "density-ui/react";

const items = [
  { href: "/", label: "Home" },
  { href: "/components", label: "Components" },
  { label: "Breadcrumb" },
];

export default function BreadcrumbEmphasisExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <Breadcrumb items={items} emphasis="primary" />
      <Breadcrumb items={items} emphasis="secondary" />
      <Breadcrumb items={items} emphasis="ghost-secondary" />
      <Breadcrumb items={items} emphasis="ghost-tertiary" />
    </View>
  );
}
