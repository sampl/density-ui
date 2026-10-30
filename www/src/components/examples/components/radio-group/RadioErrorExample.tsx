import { RadioGroup } from "density-ui/react";

export default function RadioErrorExample() {
  return (
    <RadioGroup
      errorMessage="Choose a theme."
      hint="Applied to this workspace."
      items={[
        { value: "light", label: "Light" },
        { value: "dark", label: "Dark" },
      ]}
      label="Theme"
    />
  );
}
