import { ScrollArea, Separator, Skeleton, View } from "density-ui/react";

export default function ScrollAreaOrientationExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <ScrollArea
        orientation="vertical"
        showFades
        fadeDepth={0}
        style={{ height: 72, width: "100%" }}
      >
        <View padding={false} style={{ minWidth: "28rem" }}>
          <Skeleton style={{ width: "100%" }} />
          <Skeleton style={{ width: "80%" }} />
          <Skeleton style={{ width: "90%" }} />
          <Skeleton style={{ width: "70%" }} />
        </View>
      </ScrollArea>
      <Separator />
      <ScrollArea
        orientation="horizontal"
        showFades
        fadeDepth={0}
        style={{ width: "100%" }}
      >
        <View padding={false} style={{ minWidth: "28rem" }}>
          <Skeleton style={{ width: "200%" }} />
          <Skeleton style={{ width: "180%" }} />
          <Skeleton style={{ width: "190%" }} />
          <Skeleton style={{ width: "170%" }} />
        </View>
      </ScrollArea>
      <Separator />
      <ScrollArea
        orientation="both"
        showFades
        fadeDepth={0}
        style={{ height: 72, width: "100%" }}
      >
        <View padding={false} style={{ minWidth: "28rem" }}>
          <Skeleton style={{ width: "200%" }} />
          <Skeleton style={{ width: "180%" }} />
          <Skeleton style={{ width: "190%" }} />
          <Skeleton style={{ width: "170%" }} />
        </View>
      </ScrollArea>
    </View>
  );
}
