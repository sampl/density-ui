import { Text, View } from "density-ui/react";

export default function TextTitleExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <Text>Regular text</Text>
      <Text title>Title text</Text>
    </View>
  );
}
