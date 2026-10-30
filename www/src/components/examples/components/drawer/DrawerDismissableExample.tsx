import { Button, Drawer, Skeleton } from "density-ui/react";

export default function DrawerDismissableExample() {
  return (
    <Drawer dismissable title="Filters" trigger={<Button>Show filters</Button>}>
      <Skeleton style={{ height: "6rem" }} />
    </Drawer>
  );
}
