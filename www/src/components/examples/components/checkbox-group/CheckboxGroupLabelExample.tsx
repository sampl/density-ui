import { CheckboxGroup } from "density-ui/react";

const items = [
  { value: "one", label: "One" },
  { value: "two", label: "Two" },
];

export default function CheckboxGroupLabelExample() {
  return <CheckboxGroup items={items} label="Field label" />;
}
