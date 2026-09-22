import { RadioGroup } from "density-base-ui";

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
