import { Button, Popover, Skeleton } from "density-ui/react";

export default function PopoverExample() {
  return (
    <Popover
      trigger={
        <Button type="button" emphasis="primary">
          Show metrics
        </Button>
      }
      title="Sprint health"
      subtitle="Velocity is steady and review time is down 18% this week."
      closeLabel="Close"
      dismissable
    >
      <Skeleton style={{ height: "5rem", width: "100%" }} />
    </Popover>
  );
}
