import { useState } from "react";
import { RadioGroup } from "density-ui/react";

export default function RadioGroupSubtitleExample() {
  const [value, setValue] = useState("email");

  return (
    <RadioGroup
      aria-label="Notifications"
      value={value}
      onValueChange={(nextValue) => {
        if (typeof nextValue === "string") setValue(nextValue);
      }}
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
