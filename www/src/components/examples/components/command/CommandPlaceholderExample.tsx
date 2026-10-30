import { useState } from "react";
import { Button, Command } from "density-ui/react";

const commandGroups = [
  {
    id: "pages",
    items: [{ id: "reports", label: "Reports", onSelect: () => {} }],
  },
];

export default function CommandPlaceholderExample() {
  const [open, setOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");

  return (
    <Command
      items={commandGroups}
      open={open}
      onOpenChange={setOpen}
      inputValue={inputValue}
      onInputValueChange={setInputValue}
      trigger={<Button type="button">Open command menu</Button>}
      placeholder="Search reports"
    />
  );
}
