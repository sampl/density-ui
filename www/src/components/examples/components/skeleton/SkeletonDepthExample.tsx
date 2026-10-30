import { Panel, Skeleton } from "density-ui/react";

export default function SkeletonDepthExample() {
  return (
    <Panel depth="2">
      <Panel depth="1">
        <Skeleton />
      </Panel>
      <Panel depth="2">
        <Skeleton />
      </Panel>
      <Panel depth="3">
        <Skeleton />
      </Panel>
      <Panel depth="4">
        <Skeleton />
      </Panel>
      <Panel depth="5">
        <Skeleton />
      </Panel>
      <Panel depth="6">
        <Skeleton />
      </Panel>
      <Panel depth="7">
        <Skeleton />
      </Panel>
    </Panel>
  );
}
