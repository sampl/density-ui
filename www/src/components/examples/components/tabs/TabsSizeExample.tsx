import { useState, type ComponentProps } from "react";
import { Tabs, View } from "density-ui/react";

const items = [
  { id: "foo", label: "Foo" },
  { id: "bar", label: "Bar" },
  { id: "baz", label: "Baz" },
];

function SizeTabs(
  props: Omit<ComponentProps<typeof Tabs>, "onValueChange" | "value">,
) {
  const [value, setValue] = useState("foo");

  return <Tabs {...props} onValueChange={setValue} value={value} />;
}

export default function TabsSizeExample() {
  return (
    <View align="stretch" gap="md" padding={false}>
      <SizeTabs items={items} size="2xs" />
      <SizeTabs items={items} size="xs" />
      <SizeTabs items={items} size="sm" />
      <SizeTabs items={items} size="md" />
      <SizeTabs items={items} size="lg" />
      <SizeTabs items={items} size="xl" />
      <SizeTabs items={items} size="2xl" />
      <SizeTabs items={items} size="3xl" />
    </View>
  );
}
