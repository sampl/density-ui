import { Button, Dialog, Skeleton } from "density-ui/react";

export default function DialogActionsExample() {
  return (
    <Dialog
      trigger={
        <Button type="button" emphasis="primary">
          Open dialog
        </Button>
      }
      actions={[
        { label: "Later", appearance: "outline", emphasis: "secondary" },
        { label: "Delete project", color: "destructive", emphasis: "primary" },
      ]}
    >
      <Skeleton style={{ height: "5rem", width: "100%" }} />
    </Dialog>
  );
}
