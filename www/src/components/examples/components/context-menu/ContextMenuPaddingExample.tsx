import { ContextMenu, View } from "density-ui/react";
import { ContextMenuExampleTarget } from "./ContextMenuExampleTarget";

const items = [
  { id: "open", label: "Open" },
  { id: "archive", label: "Archive" },
];

export default function ContextMenuPaddingExample() {
  return (
    <View align="center" gap="md" orientation="horizontal" padding={false} wrap>
      <ContextMenu
        trigger={<ContextMenuExampleTarget />}
        items={items}
        padding={false}
      />
      <ContextMenu trigger={<ContextMenuExampleTarget />} items={items} />
    </View>
  );
}
