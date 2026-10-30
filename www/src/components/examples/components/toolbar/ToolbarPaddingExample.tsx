import { Skeleton, Toolbar, View } from "density-ui/react";

export default function ToolbarPaddingExample() {
  return (
    <View>
      <Toolbar
        padding={false}
        childrenEnd={<ToolbarSkeletonGroup />}
        childrenMiddle={<ToolbarMiddleSkeleton />}
        childrenStart={<ToolbarSkeletonGroup />}
      />
      <Toolbar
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
