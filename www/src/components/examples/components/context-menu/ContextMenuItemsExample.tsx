import { ContextMenu, type ContextMenuItem } from "density-ui/react";
import { ContextMenuExampleTarget } from "./ContextMenuExampleTarget";

const items: ContextMenuItem[] = [
  { id: "open", label: "Open" },
  { id: "separator", type: "separator" as const },
  { id: "archive", label: "Archive", disabled: true },
  { id: "delete", label: "Delete", color: "destructive" },
];

export default function ContextMenuItemsExample() {
  return <ContextMenu trigger={<ContextMenuExampleTarget />} items={items} />;
}
