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
          title: "Duplicate",
          childrenStart: <Copy aria-hidden="true" />,
          childrenEnd: "⌘D",
        },
        {
          id: "docs",
          type: "link",
          title: "Documentation",
          href: "/docs/components/dropdown-menu/",
        },
        {
          id: "share",
          type: "submenu",
          title: "Share",
          childrenEnd: "Team",
          items: [
            { id: "copy", title: "Copy link" },
            {
              id: "export",
              type: "submenu",
              title: "Export",
              items: [{ id: "pdf", title: "Save as PDF" }],
            },
          ],
        },
        { id: "separator", type: "separator" },
        { id: "archive", title: "Archive", disabled: true },
        {
          id: "delete",
          title: "Delete",
          color: "destructive",
          childrenStart: <Trash aria-hidden="true" />,
        },
        { id: "warning", title: "Review changes", color: "warning" },
        { id: "success", title: "Approve", color: "success" },
      ]}
    />
  );
}
