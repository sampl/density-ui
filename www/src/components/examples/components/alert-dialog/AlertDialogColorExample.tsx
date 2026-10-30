import { AlertDialog, Button } from "density-ui/react";

export default function AlertDialogColorExample() {
  return (
    <AlertDialog
      trigger={<Button type="button">Open alert dialog</Button>}
      title="Publish changes?"
      subtitle="This will make the preview visible to the whole team."
      actions={[
        { label: "Review again", color: "warning" },
        { label: "Publish", color: "success", emphasis: "primary" },
      ]}
    />
  );
}
