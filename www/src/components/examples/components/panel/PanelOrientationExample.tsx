import { Panel, Skeleton } from "density-ui/react";

export default function PanelOrientationExample() {
  return (
    <Panel aria-label="Panel directions">
      <Panel border="border" orientation="horizontal">
        <Skeleton />
        <Skeleton />
      </Panel>
      <Panel border="border" orientation="vertical">
        <Skeleton />
        <Skeleton />
      </Panel>
    </Panel>
  );
}
