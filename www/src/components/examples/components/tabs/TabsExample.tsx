import { Tabs } from "density-ui/react";
import { useState } from "react";

export default function TabsExample() {
  const [value, setValue] = useState("foo");

  return (
    <Tabs
      aria-label="Example tabs"
      value={value}
      onValueChange={setValue}
      items={[
        { id: "foo", label: "Foo" },
        { id: "bar", label: "Bar" },
        { id: "baz", label: "Baz" },
      ]}
    />
  );
}
