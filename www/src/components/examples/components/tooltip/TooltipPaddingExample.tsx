import { Tooltip, View, Label } from "density-ui/react";

export default function TooltipPaddingExample() {
  return (
    <View orientation="horizontal" padding={false}>
      <Tooltip
        trigger={<Label>None</Label>}
        content="No padding"
        padding={false}
      />
      <Tooltip
        trigger={<Label>Padding enabled</Label>}
        content="Size-derived padding"
      />
    </View>
  );
}
