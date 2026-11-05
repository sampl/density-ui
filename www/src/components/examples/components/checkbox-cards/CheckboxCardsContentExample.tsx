import { useState } from "react";
import { Pencil, Search } from "lucide-react";
import { CheckboxCards, Text, View } from "density-ui/react";

export default function CheckboxCardsContentExample() {
  const [value, setValue] = useState(["research"]);

  return (
    <CheckboxCards
      aria-label="Project phases"
      value={value}
      onValueChange={setValue}
      items={[
        {
          value: "research",
          content: (
            <View align="start" gap="sm" padding={false}>
              <Search aria-hidden="true" size={32} />
              <View gap="xs" padding={false}>
                <Text title>Research</Text>
                <Text size="sm" emphasis="secondary">
                  Understand the problem
                </Text>
              </View>
            </View>
          ),
        },
        {
          value: "design",
          content: (
            <View align="start" gap="sm" padding={false}>
              <Pencil aria-hidden="true" size={32} />
              <View gap="xs" padding={false}>
                <Text title>Design</Text>
                <Text size="sm" emphasis="secondary">
                  Explore a solution
                </Text>
              </View>
            </View>
          ),
        },
      ]}
    />
  );
}
