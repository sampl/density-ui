import { Button, Drawer, Skeleton } from "density-ui/react";

export default function DrawerTriggerExample() {
  return (
    <Drawer
      trigger={
        <Button type="button" emphasis="outline">
          Show filters
        </Button>
      }
      title="Filters"
    >
      <Skeleton style={{ height: "5rem", width: "100%" }} />
    </Drawer>
  );
}
