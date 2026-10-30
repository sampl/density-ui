import { useState } from "react";
import { Switch } from "density-ui/react";

export default function SwitchErrorExample() {
  const [enabled, setEnabled] = useState(false);

  return (
    <Switch
      errorMessage="Enable notifications to continue."
      hint="Applied to project updates."
      label="Notifications"
      checked={enabled}
      onCheckedChange={setEnabled}
    >
      Enabled
    </Switch>
  );
}
