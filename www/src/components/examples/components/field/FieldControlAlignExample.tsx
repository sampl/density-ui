import { useState } from "react";
import { Field, Switch, View } from "density-ui/react";

export default function FieldControlAlignExample() {
  const [emailNotifications, setEmailNotifications] = useState(true);

  return (
    <View gap="xl" padding={false}>
      <Field
        label="Email notifications"
        hint="Get important workspace updates."
        orientation="horizontal"
        hintPlacement="label"
        controlAlign="start"
      >
        <Switch
          checked={emailNotifications}
          onCheckedChange={setEmailNotifications}
        />
      </Field>
      <Field
        label="Email notifications"
        hint="Get important workspace updates."
        orientation="horizontal"
        hintPlacement="label"
        controlAlign="end"
      >
        <Switch
          checked={emailNotifications}
          onCheckedChange={setEmailNotifications}
        />
      </Field>
    </View>
  );
}
