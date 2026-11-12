import { Button, DropdownMenu } from "density-ui/react";
import { Copy, Folder, Trash } from "lucide-react";

export default function DropdownMenuItemsExample() {
  return (
    <DropdownMenu
      trigger={
        <Button>
          <Folder aria-hidden="true" />
          Project actions
        </Button>
      }
      items={[
        {
          id: "duplicate",
          label: "Duplicate",
          childrenStart: <Copy aria-hidden="true" />,
          childrenEnd: "⌘D",
        },
        {
          id: "docs",
          type: "link",
          label: "Documentation",
          href: "/docs/components/dropdown-menu/",
        },
        {
          id: "share",
          type: "submenu",
          label: "Share",
          childrenEnd: "Team",
          items: [
            { id: "copy", label: "Copy link" },
            {
              id: "export",
              type: "submenu",
              label: "Export",
              items: [{ id: "pdf", label: "Save as PDF" }],
            },
          ],
        },
        { id: "separator", type: "separator" },
        { id: "archive", label: "Archive", disabled: true },
        {
          id: "delete",
          label: "Delete",
          color: "destructive",
          childrenStart: <Trash aria-hidden="true" />,
        },
        { id: "warning", label: "Review changes", color: "warning" },
        { id: "success", label: "Approve", color: "success" },
      ]}
    />
  );
}
