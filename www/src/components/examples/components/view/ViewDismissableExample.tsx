import { Close, Skeleton, View } from "density-ui/react";

export default function ViewDismissableExample() {
  return (
    <View
      padding="md"
      aria-label="Dismissable project summary"
      border="border"
      depth={1}
    >
      <Close
        appearance="ghost"
        emphasis="primary"
        onClick={() => undefined}
        style={{ alignSelf: "flex-end", flex: "0 0 auto" }}
      />
      <Skeleton style={{ width: "12rem" }} />
    </View>
  );
}
