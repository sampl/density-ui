import { Tooltip, View, Text } from "density-ui/react";

export default function TooltipPaddingExample() {
  return (
    <View orientation="horizontal" padding="none">
      <Tooltip
        padding="none"
        trigger={<Text>None</Text>}
        content="Size-derived padding"
      />
      <Tooltip
        padding="sm"
        trigger={<Text>Small</Text>}
        content="Size-derived padding"
      />
      <Tooltip
        padding="md"
        trigger={<Text>Medium</Text>}
        content="Size-derived padding"
      />
      <Tooltip
        padding="lg"
        trigger={<Text>Large</Text>}
        content="Size-derived padding"
      />
    </View>
  );
}
