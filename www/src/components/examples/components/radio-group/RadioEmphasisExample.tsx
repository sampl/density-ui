import { RadioGroup, View } from "density-ui/react";

const items = [{ value: "on", label: "Enabled" }];

export default function RadioEmphasisExample() {
  return (
    <View>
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
        aria-label="Outline radio"
        emphasis="outline"
        items={items}
        value="on"
      />
      <RadioGroup
        aria-label="Ghost radio"
        emphasis="ghost-primary"
        items={items}
        value="on"
      />
    </View>
  );
}
