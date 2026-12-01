import { Close, View } from "density-ui/react";

export default function CloseShapeExample() {
  return (
    <View orientation="horizontal" padding="none">
      <Close aria-label="Round close button" />
      <Close aria-label="Square close button" radius="none" />
    </View>
  );
}
