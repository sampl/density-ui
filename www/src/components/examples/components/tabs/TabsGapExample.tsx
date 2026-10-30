import { useState, type ComponentProps } from "react";
import { Tabs, View } from "density-ui/react";

const items = [
  { id: "foo", label: "Foo" },
  { id: "bar", label: "Bar" },
  { id: "baz", label: "Baz" },
];

function GapTabs(
  props: Omit<ComponentProps<typeof Tabs>, "onValueChange" | "value">,
) {
  const [value, setValue] = useState("foo");

  return <Tabs {...props} onValueChange={setValue} value={value} />;
}

export default function TabsGapExample() {
  return (
    <View align="stretch" gap="md" padding={false}>
      <GapTabs gap="none" items={items} />
      <GapTabs gap="2xs" items={items} />
      <GapTabs gap="xs" items={items} />
      <GapTabs gap="sm" items={items} />
      <GapTabs gap="md" items={items} />
      <GapTabs gap="lg" items={items} />
      <GapTabs gap="xl" items={items} />
      <GapTabs gap="2xl" items={items} />
      <GapTabs gap="3xl" items={items} />
    </View>
  );
}
