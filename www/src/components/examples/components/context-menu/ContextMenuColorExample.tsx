import { ContextMenu } from "density-ui/react";
import { ContextMenuExampleTarget } from "./ContextMenuExampleTarget";

export default function ContextMenuColorExample() {
  return (
    <ContextMenu
      trigger={<ContextMenuExampleTarget />}
      items={[
        { id: "approve", label: "Approve", color: "success" },
        { id: "flag", label: "Flag for review", color: "warning" },
        { id: "separator", type: "separator" },
        { id: "delete", label: "Delete", color: "destructive" },
      ]}
    />
  );
}
