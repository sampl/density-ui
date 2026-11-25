import { useState } from "react";
import { Button, Command } from "density-ui/react";

const commandGroups = [
  {
    id: "workspace",
    items: [
      { id: "projects", title: "Projects", onSelect: () => {} },
      { id: "team", title: "Team", keywords: ["people"], onSelect: () => {} },
    ],
  },
];

export default function CommandFilteringExample() {
  const [open, setOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");

  return (
    <Command
      items={commandGroups}
      open={open}
      onOpenChange={setOpen}
      inputValue={inputValue}
      onInputValueChange={setInputValue}
      emptyLabel="No matching workspace action"
      trigger={<Button type="button">Open workspace commands</Button>}
    />
  );
}
