import { Panel, Skeleton } from "density-ui/react";

export default function PanelSizeExample() {
  return (
    <Panel aria-label="Panel sizes">
      <Panel border="border" size="2xs">
        <Skeleton />
      </Panel>
      <Panel border="border" size="xs">
        <Skeleton />
      </Panel>
      <Panel border="border" size="sm">
        <Skeleton />
      </Panel>
      <Panel border="border" size="md">
        <Skeleton />
      </Panel>
      <Panel border="border" size="lg">
        <Skeleton />
      </Panel>
      <Panel border="border" size="xl">
        <Skeleton />
      </Panel>
      <Panel border="border" size="2xl">
        <Skeleton />
      </Panel>
      <Panel border="border" size="3xl">
        <Skeleton />
      </Panel>
    </Panel>
  );
}
