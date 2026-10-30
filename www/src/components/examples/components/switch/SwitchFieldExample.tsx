import { useState } from "react";
import { Switch } from "density-ui/react";
export default function SwitchFieldExample() {
  const [enabled, setEnabled] = useState(true);

  return (
    <Switch
      checked={enabled}
      label="Notifications"
      hint="Applied to project updates."
      onCheckedChange={setEnabled}
    >
      Enabled
    </Switch>
  );
}
