import { Button, AlertDialog } from "density-ui/react";

export default function AlertDialogExample() {
  return (
    <AlertDialog
      trigger={
        <Button type="button" emphasis="primary">
          Delete report
        </Button>
      }
      title="Delete quarterly report?"
      subtitle="This removes the report from everyone's dashboard. This action cannot be undone."
      dismissable
      actions={[{ label: "Delete report", color: "destructive" }]}
    />
  );
}
