import { useState, type ComponentProps } from "react";
import { Tabs, View } from "density-ui/react";

const items = [
  { id: "foo", label: "Foo" },
  { id: "bar", label: "Bar" },
  { id: "baz", label: "Baz" },
];

function PaddingTabs(
  props: Omit<ComponentProps<typeof Tabs>, "onValueChange" | "value">,
) {
  const [value, setValue] = useState("foo");

  return <Tabs {...props} onValueChange={setValue} value={value} />;
}

export default function TabsPaddingExample() {
  return (
    <View align="stretch" gap="md" padding={false}>
      <PaddingTabs items={items} padding={false} />
      <PaddingTabs items={items} />
    </View>
  );
}
