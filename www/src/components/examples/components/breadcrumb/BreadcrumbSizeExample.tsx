import { Breadcrumb, View } from "density-ui/react";

const items = [
  { href: "/", label: "Home" },
  { href: "/components", label: "Components" },
  { label: "Breadcrumb" },
];

export default function BreadcrumbSizeExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <Breadcrumb items={items} size="2xs" />
      <Breadcrumb items={items} size="xs" />
      <Breadcrumb items={items} size="sm" />
      <Breadcrumb items={items} size="md" />
      <Breadcrumb items={items} size="lg" />
      <Breadcrumb items={items} size="xl" />
      <Breadcrumb items={items} size="2xl" />
      <Breadcrumb items={items} size="3xl" />
    </View>
  );
}
