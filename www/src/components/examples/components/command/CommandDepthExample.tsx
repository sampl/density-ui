import { useState } from "react";
import { Button, Command, View } from "density-ui/react";

const commandGroups = [
  {
    id: "pages",
    items: [{ id: "reports", title: "Reports", onSelect: () => {} }],
  },
];

export default function CommandDepthExample() {
  const [open, setOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");

  return (
    <View align="center" gap="md" orientation="horizontal" padding={false} wrap>
      <Command
        items={commandGroups}
        open={open}
        onOpenChange={setOpen}
        inputValue={inputValue}
        onInputValueChange={setInputValue}
        trigger={<Button type="button">-2</Button>}
        depth={-2}
      />
      <Command
        items={commandGroups}
        open={open}
        onOpenChange={setOpen}
        inputValue={inputValue}
        onInputValueChange={setInputValue}
        trigger={<Button type="button">-1</Button>}
        depth={-1}
      />
      <Command
        items={commandGroups}
        open={open}
        onOpenChange={setOpen}
        inputValue={inputValue}
        onInputValueChange={setInputValue}
        trigger={<Button type="button">0</Button>}
        depth={0}
      />
      <Command
        items={commandGroups}
        open={open}
        onOpenChange={setOpen}
        inputValue={inputValue}
        onInputValueChange={setInputValue}
        trigger={<Button type="button">1</Button>}
        depth={1}
      />
      <Command
        items={commandGroups}
        open={open}
        onOpenChange={setOpen}
        inputValue={inputValue}
        onInputValueChange={setInputValue}
        trigger={<Button type="button">2</Button>}
        depth={2}
      />
    </View>
  );
}
