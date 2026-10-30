import { ContextMenu, View } from "density-ui/react";
import { ContextMenuExampleTarget } from "./ContextMenuExampleTarget";

const items = [
  { id: "open", label: "Open" },
  { id: "archive", label: "Archive" },
];

export default function ContextMenuSizeExample() {
  return (
    <View align="center" gap="md" orientation="horizontal" padding={false} wrap>
      <ContextMenu
        trigger={<ContextMenuExampleTarget />}
        items={items}
        size="2xs"
      />
      <ContextMenu
        trigger={<ContextMenuExampleTarget />}
        items={items}
        size="xs"
      />
      <ContextMenu
        trigger={<ContextMenuExampleTarget />}
        items={items}
        size="sm"
      />
      <ContextMenu
        trigger={<ContextMenuExampleTarget />}
        items={items}
        size="md"
      />
      <ContextMenu
        trigger={<ContextMenuExampleTarget />}
        items={items}
        size="lg"
      />
      <ContextMenu
        trigger={<ContextMenuExampleTarget />}
        items={items}
        size="xl"
      />
      <ContextMenu
        trigger={<ContextMenuExampleTarget />}
        items={items}
        size="2xl"
      />
      <ContextMenu
        trigger={<ContextMenuExampleTarget />}
        items={items}
        size="3xl"
      />
    </View>
  );
}
