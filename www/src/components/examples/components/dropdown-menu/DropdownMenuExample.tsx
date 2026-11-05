import { useState } from "react";
import { Button, DropdownMenu } from "density-ui/react";

export default function DropdownMenuExample() {
  const [open, setOpen] = useState(false);
  return (
    <DropdownMenu
      trigger={<Button>Actions</Button>}
      open={open}
      onOpenChange={setOpen}
      items={[
        { id: "open", label: "Open details" },
        { id: "duplicate", label: "Duplicate" },
      ]}
    />
  );
}
