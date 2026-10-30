import { Button, Popover, Skeleton } from "density-ui/react";

export default function PopoverDismissableExample() {
  return (
    <Popover
      dismissable
      trigger={<Button>Show metrics</Button>}
      title="Sprint health"
    >
      <Skeleton style={{ height: "3rem", width: "12rem" }} />
    </Popover>
  );
}
