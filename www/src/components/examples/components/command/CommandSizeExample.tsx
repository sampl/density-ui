import { useState } from "react";
import { Button, Command, View } from "density-ui/react";

const commandGroups = [
  {
    id: "pages",
    items: [{ id: "reports", label: "Reports", onSelect: () => {} }],
  },
];

export default function CommandSizeExample() {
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
        trigger={<Button type="button">2xs</Button>}
        size="2xs"
      />
      <Command
        items={commandGroups}
        open={open}
        onOpenChange={setOpen}
        inputValue={inputValue}
        onInputValueChange={setInputValue}
        trigger={<Button type="button">xs</Button>}
        size="xs"
      />
      <Command
        items={commandGroups}
        open={open}
        onOpenChange={setOpen}
        inputValue={inputValue}
        onInputValueChange={setInputValue}
        trigger={<Button type="button">sm</Button>}
        size="sm"
      />
      <Command
        items={commandGroups}
        open={open}
        onOpenChange={setOpen}
        inputValue={inputValue}
        onInputValueChange={setInputValue}
        trigger={<Button type="button">md</Button>}
        size="md"
      />
      <Command
        items={commandGroups}
        open={open}
        onOpenChange={setOpen}
        inputValue={inputValue}
        onInputValueChange={setInputValue}
        trigger={<Button type="button">lg</Button>}
        size="lg"
      />
      <Command
        items={commandGroups}
        open={open}
        onOpenChange={setOpen}
        inputValue={inputValue}
        onInputValueChange={setInputValue}
        trigger={<Button type="button">xl</Button>}
        size="xl"
      />
      <Command
        items={commandGroups}
        open={open}
        onOpenChange={setOpen}
        inputValue={inputValue}
        onInputValueChange={setInputValue}
        trigger={<Button type="button">2xl</Button>}
        size="2xl"
      />
      <Command
        items={commandGroups}
        open={open}
        onOpenChange={setOpen}
        inputValue={inputValue}
        onInputValueChange={setInputValue}
        trigger={<Button type="button">3xl</Button>}
        size="3xl"
      />
    </View>
  );
}
