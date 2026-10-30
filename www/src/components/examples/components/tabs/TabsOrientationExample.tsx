import { useState, type ComponentProps } from "react";
import { Separator, Skeleton, Tabs, View } from "density-ui/react";

const items = [
  {
    id: "foo",
    label: "Foo",
    content: (
      <View align="start" gap="2xs" padding={false}>
        <Skeleton style={{ width: "100%" }} />
        <Skeleton style={{ width: "84%" }} />
        <Skeleton style={{ width: "92%" }} />
        <Skeleton style={{ width: "68%" }} />
        <Skeleton style={{ width: "76%" }} />
      </View>
    ),
  },
  {
    id: "bar",
    label: "Bar",
    content: (
      <View align="start" gap="2xs" padding={false}>
        <Skeleton style={{ width: "100%" }} />
        <Skeleton style={{ width: "84%" }} />
        <Skeleton style={{ width: "92%" }} />
        <Skeleton style={{ width: "68%" }} />
        <Skeleton style={{ width: "76%" }} />
      </View>
    ),
  },
  {
    id: "baz",
    label: "Baz",
    content: (
      <View align="start" gap="2xs" padding={false}>
        <Skeleton style={{ width: "100%" }} />
        <Skeleton style={{ width: "84%" }} />
        <Skeleton style={{ width: "92%" }} />
        <Skeleton style={{ width: "68%" }} />
        <Skeleton style={{ width: "76%" }} />
      </View>
    ),
  },
];

function OrientationTabs(
  props: Omit<ComponentProps<typeof Tabs>, "onValueChange" | "value">,
) {
  const [value, setValue] = useState("foo");

  return <Tabs {...props} onValueChange={setValue} value={value} />;
}

export default function TabsOrientationExample() {
  return (
    <View align="stretch" gap="md" padding={false}>
      <OrientationTabs items={items} orientation="horizontal" />
      <Separator orientation="horizontal" />
      <OrientationTabs items={items} orientation="vertical" />
    </View>
  );
}
