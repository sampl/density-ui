import { densityDepths } from "density-ui/core";
import { ContextMenu, View } from "density-ui/react";
import { ContextMenuExampleTarget } from "./ContextMenuExampleTarget";

const items = [
  { id: "open", title: "Open" },
  { id: "archive", title: "Archive" },
];

export default function ContextMenuDepthExample() {
  return (
    <View align="center" gap="md" orientation="horizontal" padding="none" wrap>
      {densityDepths.map((depth) => (
        <ContextMenu
          key={depth}
          trigger={
            <ContextMenuExampleTarget
              aria-label={`Right-click me! Depth ${depth}`}
            />
          }
          items={items}
          depth={depth}
        />
      ))}
    </View>
  );
}
