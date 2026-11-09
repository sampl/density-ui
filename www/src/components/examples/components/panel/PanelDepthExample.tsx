import { Panel, Skeleton } from "density-ui/react";

export default function PanelDepthExample() {
  return (
    <Panel aria-label="Panel depths">
      <Panel border="border" depth={-2}>
        <Skeleton />
      </Panel>
      <Panel border="border" depth={-1}>
        <Skeleton />
      </Panel>
      <Panel border="border" depth={0}>
        <Skeleton />
      </Panel>
      <Panel border="border" depth={1}>
        <Skeleton />
      </Panel>
      <Panel border="border" depth={2}>
        <Skeleton />
      </Panel>
    </Panel>
  );
}
