import { useState } from "react";
import { CheckboxCards } from "density-ui/react";

export default function CheckboxCardsSubtitleExample() {
  const [value, setValue] = useState(["email"]);

  return (
    <CheckboxCards
      aria-label="Notifications"
      value={value}
      onValueChange={setValue}
      items={[
        {
          value: "email",
          title: "Email",
          subtitle: "Receive a summary of activity in your workspace.",
        },
        {
          value: "push",
          title: "Push",
          subtitle: "See updates on your device as they happen.",
        },
      ]}
    />
  );
}
