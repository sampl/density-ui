import { Label, View } from "density-ui/react";

export default function LabelTitleExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <Label>Regular label</Label>
      <Label title>Title label</Label>
    </View>
  );
}
