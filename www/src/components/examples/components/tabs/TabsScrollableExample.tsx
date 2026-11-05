import { useState } from "react";
import { Tabs } from "density-ui/react";

const items = [
  { id: "overview", label: "Overview" },
  { id: "activity", label: "Activity log" },
  { id: "permissions", label: "Permissions" },
  { id: "notifications", label: "Notifications" },
  { id: "integrations", label: "Integrations" },
];

export default function TabsScrollableExample() {
  const [value, setValue] = useState(items[0].id);

  return (
    <Tabs
      aria-label="Project sections"
      depth="2"
      items={items}
      onValueChange={setValue}
      scrollable
      style={{ maxWidth: "14rem" }}
      value={value}
    />
  );
}
