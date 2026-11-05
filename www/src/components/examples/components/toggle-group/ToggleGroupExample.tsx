import { useState } from "react";
import { ToggleGroup } from "density-ui/react";
import { Grid2X2, List } from "lucide-react";

export default function ToggleGroupExample() {
  const [value, setValue] = useState(["list"]);

  return (
    <ToggleGroup
      value={value}
      onValueChange={setValue}
      aria-label="View layout"
      items={[
        {
          value: "list",
          label: <List aria-hidden="true" size={16} strokeWidth={1.75} />,
          "aria-label": "List view",
        },
        {
          value: "grid",
          label: <Grid2X2 aria-hidden="true" size={16} strokeWidth={1.75} />,
          "aria-label": "Grid view",
        },
      ]}
    />
  );
}
