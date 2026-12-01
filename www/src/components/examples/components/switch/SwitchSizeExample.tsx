import { useState, type ComponentProps } from "react";
import { Switch, View } from "density-ui/react";

function SizeSwitch({ size }: { size: ComponentProps<typeof Switch>["size"] }) {
  const [enabled, setEnabled] = useState(true);

  return (
    <Switch checked={enabled} onCheckedChange={setEnabled} size={size}>
      {size}
    </Switch>
  );
}

export default function SwitchSizeExample() {
  return (
    <View padding="md">
      <SizeSwitch size="2xs" />
      <SizeSwitch size="xs" />
      <SizeSwitch size="sm" />
      <SizeSwitch size="md" />
      <SizeSwitch size="lg" />
      <SizeSwitch size="xl" />
      <SizeSwitch size="2xl" />
      <SizeSwitch size="3xl" />
    </View>
  );
}
