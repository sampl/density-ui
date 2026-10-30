import { Skeleton, Tabs, View } from "density-ui/react";
import { useState } from "react";

export default function TabsContentExample() {
  const [value, setValue] = useState("foo");

  return (
    <Tabs
      aria-label="Example tabs"
      items={[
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
      ]}
      onValueChange={setValue}
      value={value}
    />
  );
}
