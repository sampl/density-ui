import { Panel, Skeleton } from "density-ui/react";

export default function SkeletonDepthExample() {
  return (
    <Panel depth={0}>
      <Panel depth={-2}>
        <Skeleton />
      </Panel>
      <Panel depth={-1}>
        <Skeleton />
      </Panel>
      <Panel depth={0}>
        <Skeleton />
      </Panel>
      <Panel depth={1}>
        <Skeleton />
      </Panel>
      <Panel depth={2}>
        <Skeleton />
      </Panel>
    </Panel>
  );
}
