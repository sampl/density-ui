import { Timeline } from "density-ui/react";

export default function TimelineColorExample() {
  return (
    <Timeline
      aria-label="Deployment status"
      items={[
        {
          id: "failed",
          title: "Checks failed",
          detail: "Two required checks need attention",
          meta: "10:12",
          color: "destructive",
        },
        {
          id: "waiting",
          title: "Approval pending",
          detail: "Waiting for release owner",
          meta: "10:18",
          color: "warning",
        },
        {
          id: "ready",
          title: "Ready to deploy",
          detail: "All blockers cleared",
          meta: "10:24",
          color: "success",
        },
      ]}
    />
  );
}
