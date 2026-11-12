import { Text, View } from "density-ui/react";

export default function ViewWidthExample() {
  return (
    <View align="start">
      <View border="border">
        <Text>Default width</Text>
      </View>
      <View border="border" width="auto">
        <Text>Auto width</Text>
      </View>
    </View>
  );
}
