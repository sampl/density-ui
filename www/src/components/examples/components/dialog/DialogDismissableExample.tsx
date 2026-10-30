import { Button, Dialog, Skeleton } from "density-ui/react";

export default function DialogDismissableExample() {
  return (
    <Dialog
      dismissable
      trigger={<Button>Edit workspace</Button>}
      title="Edit workspace"
    >
      <Skeleton style={{ height: "3rem", width: "12rem" }} />
    </Dialog>
  );
}
