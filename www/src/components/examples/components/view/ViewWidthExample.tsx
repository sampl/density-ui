import { Text, View } from "density-ui/react";

export default function ViewWidthExample() {
  return (
    <View padding="md" align="start">
      <View padding="md" border="border">
        <Text>Default width</Text>
      </View>
      <View padding="md" border="border" width="auto">
        <Text>Auto width</Text>
      </View>
    </View>
  );
}
