import { CheckboxGroup } from "density-ui/react";

const items = [
  { value: "one", label: "One" },
  { value: "two", label: "Two" },
];

export default function CheckboxGroupErrorExample() {
  return (
    <CheckboxGroup
      errorMessage="Choose at least one option."
      hint="Choose any option."
      items={items}
      label="Options"
    />
  );
}
