import { ContextMenu, View } from "density-ui/react";
import { ContextMenuExampleTarget } from "./ContextMenuExampleTarget";

const items = [
  { id: "open", title: "Open" },
  { id: "archive", title: "Archive" },
];

export default function ContextMenuPaddingExample() {
  return (
    <View align="center" gap="md" orientation="horizontal" padding="none" wrap>
      <ContextMenu
        padding="none"
        trigger={<ContextMenuExampleTarget />}
        items={items}
      />
      <ContextMenu
        padding="sm"
        trigger={<ContextMenuExampleTarget />}
        items={items}
      />
      <ContextMenu
        padding="md"
        trigger={<ContextMenuExampleTarget />}
        items={items}
      />
      <ContextMenu
        padding="lg"
        trigger={<ContextMenuExampleTarget />}
        items={items}
      />
    </View>
  );
}
