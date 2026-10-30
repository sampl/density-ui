import { Button, AlertDialog, Skeleton } from "density-ui/react";

export default function AlertDialogContentExample() {
  return (
    <AlertDialog
      trigger={<Button type="button">Open alert</Button>}
      title="Title"
      subtitle="Subtitle"
      closeLabel="Never mind"
    >
      <Skeleton style={{ height: "5rem", width: "100%" }} />
    </AlertDialog>
  );
}
