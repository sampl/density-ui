import { useState, type ComponentProps } from "react";
import { Navigation, View } from "density-ui/react";

const items = [
  { id: "overview", label: "Overview" },
  { id: "settings", label: "Settings" },
];

function SizeNavigation({
  size,
}: {
  size: ComponentProps<typeof Navigation>["size"];
}) {
  const [activeId, setActiveId] = useState("overview");

  return (
    <Navigation
      activeId={activeId}
      aria-label={`${size} navigation`}
      items={items}
      onActiveIdChange={setActiveId}
      size={size}
    />
  );
}

export default function NavigationSizeExample() {
  return (
    <View align="start" gap="lg" layout="grid" padding={false}>
      <SizeNavigation size="2xs" />
      <SizeNavigation size="xs" />
      <SizeNavigation size="sm" />
      <SizeNavigation size="md" />
      <SizeNavigation size="lg" />
      <SizeNavigation size="xl" />
      <SizeNavigation size="2xl" />
      <SizeNavigation size="3xl" />
    </View>
  );
}
