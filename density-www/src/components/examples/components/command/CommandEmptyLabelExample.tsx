import { useState } from "react";
import { Button, Command } from "density-base-ui";

const commandGroups = [
  {
    id: "pages",
    items: [{ id: "reports", label: "Reports", onSelect: () => {} }],
  },
];

export default function CommandEmptyLabelExample() {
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
      emptyLabel="No matching reports"
    />
  );
}
