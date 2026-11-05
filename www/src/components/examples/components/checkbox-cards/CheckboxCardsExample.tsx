import { useState } from "react";
import { CheckboxCards, Label, View } from "density-ui/react";

export default function CheckboxCardsExample() {
  const [value, setValue] = useState(["research"]);

  return (
    <CheckboxCards
      aria-label="Project phases"
      items={[
        {
          value: "research",
          "aria-label": "Research",
          label: (
            <View gap="xs" padding={false}>
              <Label title>Research</Label>
              <Label emphasis="secondary">Understand the problem</Label>
            </View>
          ),
        },
        {
          value: "design",
          "aria-label": "Design",
          label: (
            <View gap="xs" padding={false}>
              <Label title>Design</Label>
              <Label emphasis="secondary">Explore a solution</Label>
            </View>
          ),
        },
        { value: "launch", label: "Launch", disabled: true },
      ]}
      value={value}
      onValueChange={setValue}
    />
  );
}
