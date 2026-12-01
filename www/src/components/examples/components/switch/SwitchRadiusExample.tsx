import { useState, type ComponentProps } from "react";
import { Switch, View } from "density-ui/react";

function RadiusSwitch({
  radius,
}: {
  radius: ComponentProps<typeof Switch>["radius"];
}) {
  const [enabled, setEnabled] = useState(true);

  return (
    <Switch checked={enabled} onCheckedChange={setEnabled} radius={radius}>
      {radius}
    </Switch>
  );
}

export default function SwitchRadiusExample() {
  return (
    <View padding="md">
      <RadiusSwitch radius="none" />
      <RadiusSwitch radius="2xs" />
      <RadiusSwitch radius="xs" />
      <RadiusSwitch radius="sm" />
      <RadiusSwitch radius="md" />
      <RadiusSwitch radius="lg" />
      <RadiusSwitch radius="xl" />
      <RadiusSwitch radius="2xl" />
      <RadiusSwitch radius="3xl" />
      <RadiusSwitch radius="full" />
    </View>
  );
}
