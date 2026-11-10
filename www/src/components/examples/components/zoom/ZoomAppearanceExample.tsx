import { View } from "density-ui/react";
import ZoomExample from "./ZoomExample";

export default function ZoomAppearanceExample() {
  return (
    <View gap="md" orientation="horizontal" padding={false} wrap>
      <ZoomExample appearance="filled" emphasis="primary" />
      <ZoomExample appearance="outline" emphasis="secondary" />
      <ZoomExample appearance="ghost" emphasis="tertiary" />
    </View>
  );
}
