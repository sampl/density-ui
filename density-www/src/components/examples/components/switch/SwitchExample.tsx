import { useState } from "react";
import { Switch } from "density-base-ui";

export default function SwitchExample() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  return (
    <Switch
      checked={notificationsEnabled}
      onCheckedChange={setNotificationsEnabled}
    >
      Enable notifications
    </Switch>
  );
}
