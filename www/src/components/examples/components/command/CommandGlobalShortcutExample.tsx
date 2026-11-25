import { useEffect, useState } from "react";
import { Button, Command } from "density-ui/react";

const commandGroups = [
  {
    id: "actions",
    items: [{ id: "search", title: "Search", onSelect: () => {} }],
  },
];

export default function CommandGlobalShortcutExample() {
  const [open, setOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <Button type="button" onClick={() => setOpen(true)}>
        Open with ⌘ K
      </Button>
      <Command
        items={commandGroups}
        open={open}
        onOpenChange={setOpen}
        inputValue={inputValue}
        onInputValueChange={setInputValue}
      />
    </>
  );
}
