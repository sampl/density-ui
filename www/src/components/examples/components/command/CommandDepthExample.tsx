import { useState } from "react";
import { densityDepths, type DensityDepth } from "density-ui/core";
import { Button, Command, View } from "density-ui/react";

const commandGroups = [
  {
    id: "pages",
    items: [{ id: "reports", title: "Reports", onSelect: () => {} }],
  },
];

function DepthCommand({ depth }: { depth: DensityDepth }) {
  const [open, setOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");

  return (
    <Command
      items={commandGroups}
      open={open}
      onOpenChange={setOpen}
      inputValue={inputValue}
      onInputValueChange={setInputValue}
      trigger={<Button type="button">{depth}</Button>}
      depth={depth}
    />
  );
}

export default function CommandDepthExample() {
  return (
    <View align="center" gap="md" orientation="horizontal" padding="none" wrap>
      {densityDepths.map((depth) => (
        <DepthCommand key={depth} depth={depth} />
      ))}
    </View>
  );
}
