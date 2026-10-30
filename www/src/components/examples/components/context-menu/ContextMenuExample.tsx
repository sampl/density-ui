import { ContextMenu } from "density-ui/react";
import { ContextMenuExampleTarget } from "./ContextMenuExampleTarget";

export default function ContextMenuExample() {
  return (
    <ContextMenu
      trigger={<ContextMenuExampleTarget />}
      items={[
        { id: "open", label: "Open details" },
        { id: "duplicate", label: "Duplicate row" },
        { id: "separator", type: "separator" },
        { id: "archive", label: "Archive" },
      ]}
    />
  );
}
