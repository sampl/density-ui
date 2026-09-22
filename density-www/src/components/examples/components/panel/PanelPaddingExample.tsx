import { Panel, Skeleton } from "density-base-ui";

export default function PanelPaddingExample() {
  return (
    <Panel aria-label="Panel padding">
      <Panel border="border" padding={false}>
        <Skeleton />
      </Panel>
      <Panel border="border">
        <Skeleton />
      </Panel>
    </Panel>
  );
}
