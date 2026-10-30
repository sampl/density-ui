import { Timeline } from "density-ui/react";

const timelineItems = [
  {
    id: "queued",
    title: "Build queued",
  },
  {
    id: "checked",
    title: "Checks passed",
  },
];

export default function TimelineExample() {
  return <Timeline aria-label="Deploy activity" items={timelineItems} />;
}
