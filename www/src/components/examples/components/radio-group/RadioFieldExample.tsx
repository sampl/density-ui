import { RadioGroup } from "density-ui/react";

export default function RadioFieldExample() {
  return (
    <RadioGroup
      label="Theme"
      hint="Applied to this workspace."
      items={[
        { value: "light", label: "Light" },
        { value: "dark", label: "Dark" },
      ]}
      value="dark"
    />
  );
}
