import { CheckboxGroup } from "density-ui/react";

const items = [
  { value: "one", title: "One" },
  { value: "two", title: "Two" },
];

export default function CheckboxGroupCheckboxPropsExample() {
  return (
    <CheckboxGroup items={items} checkboxProps={{ emphasis: "primary" }} />
  );
}
