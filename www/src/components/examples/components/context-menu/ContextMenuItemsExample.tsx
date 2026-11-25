import { ContextMenu, type ContextMenuItem } from "density-ui/react";
import { Copy, Trash } from "lucide-react";
import { ContextMenuExampleTarget } from "./ContextMenuExampleTarget";

const items: ContextMenuItem[] = [
  {
    id: "open",
    title: "Open",
    childrenStart: <Copy aria-hidden="true" />,
    childrenEnd: "⌘O",
  },
  { id: "separator", type: "separator" as const },
  { id: "archive", title: "Archive", disabled: true },
  {
    id: "delete",
    title: "Delete",
    color: "destructive",
    childrenStart: <Trash aria-hidden="true" />,
  },
];

export default function ContextMenuItemsExample() {
  return <ContextMenu trigger={<ContextMenuExampleTarget />} items={items} />;
}
