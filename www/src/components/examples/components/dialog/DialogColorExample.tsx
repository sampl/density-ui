import { Button, Dialog, Skeleton } from "density-ui/react";

export default function DialogColorExample() {
  return (
    <Dialog
      trigger={<Button type="button">Open dialog</Button>}
      actions={[
        { label: "Keep draft" },
        { label: "Archive", color: "warning" },
        { label: "Delete", color: "destructive" },
      ]}
    >
      <Skeleton style={{ height: "5rem", width: "100%" }} />
    </Dialog>
  );
}
