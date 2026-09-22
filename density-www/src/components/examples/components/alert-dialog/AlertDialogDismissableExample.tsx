import { AlertDialog, Button } from "density-base-ui";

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
