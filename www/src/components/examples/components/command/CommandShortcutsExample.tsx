import { useState } from "react";
import { Button, Command } from "density-ui/react";

const commandGroups = [
  {
    id: "actions",
    label: "Actions",
    items: [
      {
        id: "new-report",
        label: "New report",
        shortcut: "⌘ N",
        onSelect: () => {},
      },
      {
        id: "open-settings",
        label: "Open settings",
        shortcut: "⌘ ,",
        onSelect: () => {},
      },
    ],
  },
];

export default function CommandShortcutsExample() {
  const [open, setOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");

  return (
    <Command
      items={commandGroups}
      open={open}
      onOpenChange={setOpen}
      inputValue={inputValue}
      onInputValueChange={setInputValue}
      trigger={<Button type="button">Open action commands</Button>}
    />
  );
}
