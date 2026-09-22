import { Timeline } from "density-base-ui";

export default function TimelineHairlineExample() {
  return (
    <Timeline
      aria-label="Deploy activity with connectors"
      showHairline
      items={[
        { id: "queued", title: "Build queued" },
        { id: "checked", title: "Checks passed" },
        { id: "deployed", title: "Preview deployed" },
      ]}
    />
  );
}
