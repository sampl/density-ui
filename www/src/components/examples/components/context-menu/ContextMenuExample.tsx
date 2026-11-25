import { ContextMenu } from "density-ui/react";
import { ContextMenuExampleTarget } from "./ContextMenuExampleTarget";

export default function ContextMenuExample() {
  return (
    <ContextMenu
      trigger={<ContextMenuExampleTarget />}
      items={[
        { id: "open", title: "Open details" },
        { id: "duplicate", title: "Duplicate row" },
        { id: "separator", type: "separator" },
        { id: "archive", title: "Archive" },
      ]}
    />
  );
}
