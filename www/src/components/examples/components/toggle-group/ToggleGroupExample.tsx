import { useState } from "react";
import { Toggle, ToggleGroup } from "density-ui/react";
import { Grid2X2, List } from "lucide-react";

export default function ToggleGroupExample() {
  const [value, setValue] = useState(["list"]);

  return (
    <ToggleGroup
      value={value}
      onValueChange={setValue}
      aria-label="View layout"
    >
      <Toggle value="list" aria-label="List view">
        <List aria-hidden="true" size={16} strokeWidth={1.75} />
      </Toggle>
      <Toggle value="grid" aria-label="Grid view">
        <Grid2X2 aria-hidden="true" size={16} strokeWidth={1.75} />
      </Toggle>
    </ToggleGroup>
  );
}
