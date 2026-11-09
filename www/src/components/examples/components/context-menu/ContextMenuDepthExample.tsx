import { ContextMenu, View } from "density-ui/react";
import { ContextMenuExampleTarget } from "./ContextMenuExampleTarget";

const items = [
  { id: "open", label: "Open" },
  { id: "archive", label: "Archive" },
];

export default function ContextMenuDepthExample() {
  return (
    <View align="center" gap="md" orientation="horizontal" padding={false} wrap>
      <ContextMenu
        trigger={<ContextMenuExampleTarget />}
        items={items}
        depth={-2}
      />
      <ContextMenu
        trigger={<ContextMenuExampleTarget />}
        items={items}
        depth={-1}
      />
      <ContextMenu
        trigger={<ContextMenuExampleTarget />}
        items={items}
        depth={0}
      />
      <ContextMenu
        trigger={<ContextMenuExampleTarget />}
        items={items}
        depth={1}
      />
      <ContextMenu
        trigger={<ContextMenuExampleTarget />}
        items={items}
        depth={2}
      />
    </View>
  );
}
