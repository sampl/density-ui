import { Skeleton, Toolbar, View } from "density-ui/react";

export default function ToolbarDepthExample() {
  return (
    <View>
      <Toolbar
        depth="1"
        childrenEnd={<ToolbarSkeletonGroup />}
        childrenMiddle={<ToolbarMiddleSkeleton />}
        childrenStart={<ToolbarSkeletonGroup />}
      />
      <Toolbar
        depth="2"
        childrenEnd={<ToolbarSkeletonGroup />}
        childrenMiddle={<ToolbarMiddleSkeleton />}
        childrenStart={<ToolbarSkeletonGroup />}
      />
      <Toolbar
        depth="3"
        childrenEnd={<ToolbarSkeletonGroup />}
        childrenMiddle={<ToolbarMiddleSkeleton />}
        childrenStart={<ToolbarSkeletonGroup />}
      />
      <Toolbar
        depth="4"
        childrenEnd={<ToolbarSkeletonGroup />}
        childrenMiddle={<ToolbarMiddleSkeleton />}
        childrenStart={<ToolbarSkeletonGroup />}
      />
      <Toolbar
        depth="5"
        childrenEnd={<ToolbarSkeletonGroup />}
        childrenMiddle={<ToolbarMiddleSkeleton />}
        childrenStart={<ToolbarSkeletonGroup />}
      />
      <Toolbar
        depth="6"
        childrenEnd={<ToolbarSkeletonGroup />}
        childrenMiddle={<ToolbarMiddleSkeleton />}
        childrenStart={<ToolbarSkeletonGroup />}
      />
      <Toolbar
        depth="7"
        childrenEnd={<ToolbarSkeletonGroup />}
        childrenMiddle={<ToolbarMiddleSkeleton />}
        childrenStart={<ToolbarSkeletonGroup />}
      />
    </View>
  );
}

function ToolbarSkeletonGroup() {
  return (
    <>
      <Skeleton style={{ width: "var(--dn-size-current-height)" }} />
      <Skeleton style={{ width: "var(--dn-size-current-height)" }} />
    </>
  );
}

function ToolbarMiddleSkeleton() {
  return (
    <Skeleton style={{ width: "calc(var(--dn-size-current-height) * 5)" }} />
  );
}
