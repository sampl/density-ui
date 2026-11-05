import { Tooltip, View, Text } from "density-ui/react";

export default function TooltipPaddingExample() {
  return (
    <View orientation="horizontal" padding={false}>
      <Tooltip
        trigger={<Text>None</Text>}
        content="No padding"
        padding={false}
      />
      <Tooltip
        trigger={<Text>Padding enabled</Text>}
        content="Size-derived padding"
      />
    </View>
  );
}
