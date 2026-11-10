import { Button, AlertDialog } from "density-ui/react";

export default function AlertDialogActionsExample() {
  return (
    <AlertDialog
      trigger={<Button type="button">Open alert</Button>}
      title="Delete project?"
      subtitle="This action cannot be undone."
      actions={[
        { label: "Keep", appearance: "outline", emphasis: "secondary" },
        {
          label: "Delete",
          appearance: "filled",
          emphasis: "primary",
          color: "destructive",
        },
      ]}
    />
  );
}
