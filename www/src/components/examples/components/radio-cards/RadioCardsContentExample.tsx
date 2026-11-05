import { useState } from "react";
import { Pencil, Search } from "lucide-react";
import { RadioCards, Text, View } from "density-ui/react";

export default function RadioCardsContentExample() {
  const [value, setValue] = useState("research");

  return (
    <RadioCards
      aria-label="Project phases"
      value={value}
      onValueChange={(nextValue) => {
        if (typeof nextValue === "string") setValue(nextValue);
      }}
      items={[
        {
          value: "research",
          content: (
            <View
              orientation="horizontal"
              align="start"
              gap="sm"
              padding={false}
            >
              <Search aria-hidden="true" size={16} />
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
            <View
              orientation="horizontal"
              align="start"
              gap="sm"
              padding={false}
            >
              <Pencil aria-hidden="true" size={16} />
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
