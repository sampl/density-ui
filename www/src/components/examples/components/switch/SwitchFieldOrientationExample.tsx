import { useState } from "react";
import { Switch, View, Separator } from "density-ui/react";
export default function SwitchFieldOrientationExample() {
  const [verticalEnabled, setVerticalEnabled] = useState(true);
  const [horizontalEnabled, setHorizontalEnabled] = useState(true);

  return (
    <View padding="md">
      <Switch
        checked={verticalEnabled}
        fieldOrientation="vertical"
        label="Vertical"
        onCheckedChange={setVerticalEnabled}
      >
        Enabled
      </Switch>
      <Separator />
      <Switch
        checked={horizontalEnabled}
        fieldOrientation="horizontal"
        label="Horizontal"
        onCheckedChange={setHorizontalEnabled}
      >
        Enabled
      </Switch>
    </View>
  );
}
