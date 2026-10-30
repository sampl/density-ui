import { Button, AlertDialog } from "density-ui/react";

export default function AlertDialogActionsExample() {
  return (
    <AlertDialog
      trigger={<Button type="button">Open alert</Button>}
      title="Delete project?"
      subtitle="This action cannot be undone."
      actions={[{ label: "Keep" }, { label: "Delete", color: "destructive" }]}
    />
  );
}
