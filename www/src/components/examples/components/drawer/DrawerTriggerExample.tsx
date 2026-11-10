import { Button, Drawer, Skeleton } from "density-ui/react";

export default function DrawerTriggerExample() {
  return (
    <Drawer
      trigger={
        <Button type="button" appearance="outline" emphasis="primary">
          Show filters
        </Button>
      }
      title="Filters"
    >
      <Skeleton style={{ height: "5rem", width: "100%" }} />
    </Drawer>
  );
}
