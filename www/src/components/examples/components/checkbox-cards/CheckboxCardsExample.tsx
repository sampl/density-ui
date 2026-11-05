import { useState } from "react";
import { CheckboxCards, Text, View } from "density-ui/react";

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
              <Text title>Research</Text>
              <Text emphasis="secondary">Understand the problem</Text>
            </View>
          ),
        },
        {
          value: "design",
          "aria-label": "Design",
          label: (
            <View gap="xs" padding={false}>
              <Text title>Design</Text>
              <Text emphasis="secondary">Explore a solution</Text>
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
