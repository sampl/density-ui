import { Button, Drawer, Skeleton } from "density-ui/react";

export default function DrawerExample() {
  return (
    <Drawer
      trigger={
        <Button type="button" appearance="outline" emphasis="primary">
          Show filters
        </Button>
      }
      title="Filters"
      subtitle="Refine visible rows by status, owner, and update time."
      dismissable
      actions={[{ label: "Apply filters", emphasis: "primary" }]}
    >
      <Skeleton />
      <Skeleton />
      <Skeleton />
      <Skeleton />
      <Skeleton />
      <Skeleton />
    </Drawer>
  );
}
