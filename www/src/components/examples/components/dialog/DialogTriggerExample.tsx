import { Button, Dialog, Skeleton } from "density-ui/react";

export default function DialogTriggerExample() {
  return (
    <Dialog
      trigger={
        <Button type="button" emphasis="primary">
          Manage workspace
        </Button>
      }
      title="Manage workspace"
    >
      <Skeleton style={{ height: "5rem", width: "100%" }} />
    </Dialog>
  );
}
