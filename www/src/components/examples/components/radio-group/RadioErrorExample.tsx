import { RadioGroup } from "density-ui/react";

export default function RadioErrorExample() {
  return (
    <RadioGroup
      errorMessage="Choose a theme."
      hint="Applied to this workspace."
      items={[
        { value: "light", title: "Light" },
        { value: "dark", title: "Dark" },
      ]}
      label="Theme"
    />
  );
}
