import { Button, Dialog, Skeleton } from "density-base-ui";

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
