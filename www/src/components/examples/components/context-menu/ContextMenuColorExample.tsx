import { ContextMenu } from "density-ui/react";
import { ContextMenuExampleTarget } from "./ContextMenuExampleTarget";

export default function ContextMenuColorExample() {
  return (
    <ContextMenu
      trigger={<ContextMenuExampleTarget />}
      items={[
        { id: "approve", title: "Approve", color: "success" },
        { id: "flag", title: "Flag for review", color: "warning" },
        { id: "separator", type: "separator" },
        { id: "delete", title: "Delete", color: "destructive" },
      ]}
    />
  );
}
