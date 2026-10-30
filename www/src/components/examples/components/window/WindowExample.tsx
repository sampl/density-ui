import { Skeleton, View, Window } from "density-ui/react";

export default function WindowExample() {
  return (
    <View padding={false} style={{ maxWidth: "34rem" }}>
      <Window style={{ aspectRatio: "16 / 10" }}>
        <View
          gap="lg"
          layout="grid"
          padding={false}
          style={{ flex: 1, gridTemplateRows: "auto 1fr auto" }}
        >
          <Skeleton style={{ width: "35%" }} />
          <Skeleton style={{ flex: 1 }} />
          <Skeleton style={{ width: "70%" }} />
        </View>
      </Window>
    </View>
  );
}
