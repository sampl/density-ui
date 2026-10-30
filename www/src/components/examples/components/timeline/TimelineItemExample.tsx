import { Timeline } from "density-ui/react";
export default function TimelineItemExample() {
  return (
    <Timeline
      aria-label="Build activity"
      items={[
        {
          id: "ready",
          title: "Ready",
          detail: "Preview generated",
          meta: "10:28",
          childrenStart: "✓",
          childrenEnd: "Open",
        },
      ]}
    />
  );
}
