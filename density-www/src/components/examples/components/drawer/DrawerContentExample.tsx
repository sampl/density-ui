import { Button, Drawer, Skeleton } from "density-base-ui";

export default function DrawerContentExample() {
  return (
    <Drawer
      trigger={<Button type="button">Open drawer</Button>}
      title="Title"
      subtitle="Subtitle"
      closeLabel="Dismiss"
      dismissable
    >
      <Skeleton style={{ height: "5rem", width: "100%" }} />
    </Drawer>
  );
}
