import { Indicator, Tabs } from "density-ui/react";
import { FileText } from "lucide-react";
import { useState } from "react";

export default function TabsChildrenStartExample() {
  const [value, setValue] = useState("activity");

  return (
    <Tabs
      aria-label="Tabs with start content"
      items={[
        {
          id: "activity",
          label: "Activity",
          childrenStart: <Indicator />,
        },
        {
          id: "files",
          label: "Files",
          childrenStart: <FileText aria-hidden="true" size="1em" />,
        },
        { id: "settings", label: "Settings" },
      ]}
      onValueChange={setValue}
      value={value}
    />
  );
}
