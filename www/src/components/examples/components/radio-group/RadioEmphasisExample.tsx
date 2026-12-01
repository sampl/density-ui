import { RadioGroup, View } from "density-ui/react";

const items = [{ value: "on", title: "Enabled" }];

export default function RadioEmphasisExample() {
  return (
    <View padding="md">
      <RadioGroup
        aria-label="Primary radio"
        emphasis="primary"
        items={items}
        value="on"
      />
      <RadioGroup
        aria-label="Secondary radio"
        emphasis="secondary"
        items={items}
        value="on"
      />
      <RadioGroup
        aria-label="Tertiary radio"
        emphasis="tertiary"
        items={items}
        value="on"
      />
    </View>
  );
}
