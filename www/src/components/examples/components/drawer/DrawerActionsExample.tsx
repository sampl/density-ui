import { Button, Drawer, Skeleton } from "density-ui/react";

export default function DrawerActionsExample() {
  return (
    <Drawer
      trigger={<Button type="button">Open drawer</Button>}
      actions={[
        { label: "Later", appearance: "outline", emphasis: "secondary" },
        { label: "Delete project", color: "destructive", emphasis: "primary" },
      ]}
    >
      <Skeleton style={{ height: "5rem", width: "100%" }} />
    </Drawer>
  );
}
