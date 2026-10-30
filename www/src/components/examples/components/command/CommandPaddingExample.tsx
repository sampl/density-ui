import { useState } from "react";
import { Button, Command, View } from "density-ui/react";

const commandGroups = [
  {
    id: "pages",
    items: [{ id: "reports", label: "Reports", onSelect: () => {} }],
  },
];

type CommandPaddingPreviewProps = {
  padding: boolean;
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
    <View align="center" gap="md" orientation="horizontal" padding={false} wrap>
      <CommandPaddingPreview padding={false} triggerLabel="None" />
      <CommandPaddingPreview padding triggerLabel="Padding enabled" />
    </View>
  );
}
