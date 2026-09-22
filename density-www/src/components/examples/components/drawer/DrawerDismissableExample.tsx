import { Button, Drawer, Skeleton } from "density-base-ui";

export default function DrawerDismissableExample() {
  return (
    <Drawer dismissable title="Filters" trigger={<Button>Show filters</Button>}>
      <Skeleton style={{ height: "6rem" }} />
    </Drawer>
  );
}
