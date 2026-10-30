import { Label, View } from "density-ui/react";

export default function LabelSizeExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <Label size="2xs">2xs label</Label>
      <Label size="xs">xs label</Label>
      <Label size="sm">sm label</Label>
      <Label size="md">md label</Label>
      <Label size="lg">lg label</Label>
      <Label size="xl">xl label</Label>
      <Label size="2xl">2xl label</Label>
      <Label size="3xl">3xl label</Label>
    </View>
  );
}
