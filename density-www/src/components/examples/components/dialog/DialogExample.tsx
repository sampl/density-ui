import { Button, Dialog, Skeleton } from "density-base-ui";

export default function DialogExample() {
  return (
    <Dialog
      trigger={
        <Button type="button" emphasis="primary">
          Edit workspace
        </Button>
      }
      title="Edit workspace"
      subtitle="Update shared workspace settings without leaving the current view."
      dismissable
      actions={[
        { label: "Cancel" },
        { label: "Save changes", emphasis: "primary" },
      ]}
    >
      <Skeleton style={{ height: "5rem", width: "100%" }} />
    </Dialog>
  );
}
