import { useState, type ComponentProps } from "react";
import { Tabs, View } from "density-ui/react";

const items = [
  { id: "foo", label: "Foo" },
  { id: "bar", label: "Bar" },
  { id: "baz", label: "Baz" },
];

function EmphasisTabs(
  props: Omit<ComponentProps<typeof Tabs>, "onValueChange" | "value">,
) {
  const [value, setValue] = useState("foo");

  return <Tabs {...props} onValueChange={setValue} value={value} />;
}

export default function TabsEmphasisExample() {
  return (
    <View align="stretch" gap="md" padding={false}>
      <EmphasisTabs appearance="filled" emphasis="primary" items={items} />
      <EmphasisTabs appearance="filled" emphasis="secondary" items={items} />
      <EmphasisTabs appearance="outline" emphasis="primary" items={items} />
      <EmphasisTabs appearance="ghost" emphasis="primary" items={items} />
      <EmphasisTabs appearance="ghost" emphasis="secondary" items={items} />
      <EmphasisTabs appearance="ghost" emphasis="tertiary" items={items} />
    </View>
  );
}
