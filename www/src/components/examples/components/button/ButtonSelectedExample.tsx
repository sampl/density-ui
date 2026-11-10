import { useState } from "react";
import { Table, ToggleGroup, type ToggleGroupProps } from "density-ui/react";

function SelectedToggleGroup({
  appearance,
  emphasis,
}: Pick<ToggleGroupProps, "appearance" | "emphasis">) {
  const [value, setValue] = useState(["yes"]);

  return (
    <ToggleGroup
      appearance={appearance}
      emphasis={emphasis}
      aria-label={`${emphasis} ${appearance} selection comparison`}
      items={[
        { value: "yes", label: "Yes" },
        { value: "no", label: "No" },
      ]}
      onValueChange={setValue}
      value={value}
    />
  );
}

export default function ButtonSelectedExample() {
  return (
    <Table
      dividers
      columns={[
        { key: "emphasis", header: "Emphasis" },
        { key: "filled", header: "Filled" },
        { key: "outline", header: "Outline" },
        { key: "ghost", header: "Ghost" },
      ]}
      rows={[
        {
          emphasis: "Primary",
          filled: (
            <SelectedToggleGroup appearance="filled" emphasis="primary" />
          ),
          outline: (
            <SelectedToggleGroup appearance="outline" emphasis="primary" />
          ),
          ghost: <SelectedToggleGroup appearance="ghost" emphasis="primary" />,
        },
        {
          emphasis: "Secondary",
          filled: (
            <SelectedToggleGroup appearance="filled" emphasis="secondary" />
          ),
          outline: (
            <SelectedToggleGroup appearance="outline" emphasis="secondary" />
          ),
          ghost: (
            <SelectedToggleGroup appearance="ghost" emphasis="secondary" />
          ),
        },
        {
          emphasis: "Tertiary",
          filled: (
            <SelectedToggleGroup appearance="filled" emphasis="tertiary" />
          ),
          outline: (
            <SelectedToggleGroup appearance="outline" emphasis="tertiary" />
          ),
          ghost: <SelectedToggleGroup appearance="ghost" emphasis="tertiary" />,
        },
      ]}
    />
  );
}
