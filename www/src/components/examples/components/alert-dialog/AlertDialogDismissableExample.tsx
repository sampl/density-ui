import { AlertDialog, Button } from "density-ui/react";

export default function AlertDialogDismissableExample() {
  return (
    <AlertDialog
      actions={[{ label: "Delete report", color: "destructive" }]}
      dismissable
      title="Delete quarterly report?"
      trigger={<Button>Delete report</Button>}
    />
  );
}
