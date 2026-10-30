import { useState } from "react";
import { Button, Command, View } from "density-ui/react";

const commandGroups = [
  {
    id: "pages",
    items: [{ id: "reports", label: "Reports", onSelect: () => {} }],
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
        trigger={<Button type="button">1</Button>}
        depth="1"
      />
      <Command
        items={commandGroups}
        open={open}
        onOpenChange={setOpen}
        inputValue={inputValue}
        onInputValueChange={setInputValue}
        trigger={<Button type="button">2</Button>}
        depth="2"
      />
      <Command
        items={commandGroups}
        open={open}
        onOpenChange={setOpen}
        inputValue={inputValue}
        onInputValueChange={setInputValue}
        trigger={<Button type="button">3</Button>}
        depth="3"
      />
      <Command
        items={commandGroups}
        open={open}
        onOpenChange={setOpen}
        inputValue={inputValue}
        onInputValueChange={setInputValue}
        trigger={<Button type="button">4</Button>}
        depth="4"
      />
      <Command
        items={commandGroups}
        open={open}
        onOpenChange={setOpen}
        inputValue={inputValue}
        onInputValueChange={setInputValue}
        trigger={<Button type="button">5</Button>}
        depth="5"
      />
      <Command
        items={commandGroups}
        open={open}
        onOpenChange={setOpen}
        inputValue={inputValue}
        onInputValueChange={setInputValue}
        trigger={<Button type="button">6</Button>}
        depth="6"
      />
      <Command
        items={commandGroups}
        open={open}
        onOpenChange={setOpen}
        inputValue={inputValue}
        onInputValueChange={setInputValue}
        trigger={<Button type="button">7</Button>}
        depth="7"
      />
    </View>
  );
}
