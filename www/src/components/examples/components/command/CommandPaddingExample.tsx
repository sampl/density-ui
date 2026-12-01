import { useState } from "react";
import { Button, Command, View, type CommandProps } from "density-ui/react";

const commandGroups = [
  {
    id: "pages",
    items: [{ id: "reports", title: "Reports", onSelect: () => {} }],
  },
];

type CommandPaddingPreviewProps = {
  padding: CommandProps["padding"];
  triggerLabel: string;
};

function CommandPaddingPreview({
  padding,
  triggerLabel,
}: CommandPaddingPreviewProps) {
  const [open, setOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");

  return (
    <Command
      items={commandGroups}
      open={open}
      onOpenChange={setOpen}
      inputValue={inputValue}
      onInputValueChange={setInputValue}
      trigger={<Button type="button">{triggerLabel}</Button>}
      padding={padding}
    />
  );
}

export default function CommandPaddingExample() {
  return (
    <View align="center" gap="md" orientation="horizontal" padding="none" wrap>
      <CommandPaddingPreview padding="none" triggerLabel="None" />
      <CommandPaddingPreview padding="sm" triggerLabel="Small" />
      <CommandPaddingPreview padding="md" triggerLabel="Medium" />
      <CommandPaddingPreview padding="lg" triggerLabel="Large" />
    </View>
  );
}
