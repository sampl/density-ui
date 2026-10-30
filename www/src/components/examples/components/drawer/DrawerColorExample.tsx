import { Button, Drawer, Skeleton } from "density-ui/react";

export default function DrawerColorExample() {
  return (
    <Drawer
      trigger={<Button type="button">Open drawer</Button>}
      actions={[
        { label: "Save", color: "success" },
        { label: "Escalate", color: "warning" },
        { label: "Delete", color: "destructive" },
      ]}
    >
      <Skeleton style={{ height: "5rem", width: "100%" }} />
    </Drawer>
  );
}
