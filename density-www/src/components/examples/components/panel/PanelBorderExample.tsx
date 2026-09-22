import { Panel, Skeleton } from "density-base-ui";

export default function PanelBorderExample() {
  return (
    <Panel aria-label="Panel borders">
      <Panel>
        <Skeleton />
      </Panel>
      <Panel border="border">
        <Skeleton />
      </Panel>
      <Panel border="none">
        <Skeleton />
      </Panel>
    </Panel>
  );
}
