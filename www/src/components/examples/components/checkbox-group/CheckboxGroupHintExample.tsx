import { CheckboxGroup } from "density-ui/react";

const items = [
  { value: "one", title: "One" },
  { value: "two", title: "Two" },
];

export default function CheckboxGroupHintExample() {
  return (
    <CheckboxGroup items={items} label="Field label" hint="Choose any option" />
  );
}
