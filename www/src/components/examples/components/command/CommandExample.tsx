import { useState } from "react";
import { Button, Command } from "density-ui/react";
import { FileText, Settings, Users } from "lucide-react";

const commandGroups = [
  {
    id: "workspace",
    label: "Workspace",
    items: [
      {
        id: "projects",
        label: "Projects",
        childrenEnd: "⌘P",
        childrenStart: <FileText size={16} />,
        onSelect: () => {},
      },
      {
        id: "team",
        label: "Team",
        childrenStart: <Users size={16} />,
        onSelect: () => {},
      },
    ],
  },
  {
    id: "settings",
    items: [
      {
        id: "settings",
        label: "Settings",
        childrenStart: <Settings size={16} />,
        onSelect: () => {},
      },
    ],
  },
];

export default function CommandExample() {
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
    />
  );
}
