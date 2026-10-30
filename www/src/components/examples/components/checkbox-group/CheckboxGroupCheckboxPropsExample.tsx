import { CheckboxGroup } from "density-ui/react";

const items = [
  { value: "one", label: "One" },
  { value: "two", label: "Two" },
];

export default function CheckboxGroupCheckboxPropsExample() {
  return (
    <CheckboxGroup items={items} checkboxProps={{ emphasis: "primary" }} />
  );
}
