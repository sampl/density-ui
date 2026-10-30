import { Spinner, View } from "density-ui/react";

export default function SpinnerOrientationExample() {
  return (
    <View align="center" gap="3xl" orientation="horizontal" padding={false}>
      <Spinner label="Horizontal" orientation="horizontal" />
      <Spinner label="Vertical" orientation="vertical" />
    </View>
  );
}
