import { RadioGroup } from "density-ui/react";

export default function RadioFieldExample() {
  return (
    <RadioGroup
      label="Theme"
      hint="Applied to this workspace."
      items={[
        { value: "light", title: "Light" },
        { value: "dark", title: "Dark" },
      ]}
      value="dark"
    />
  );
}
