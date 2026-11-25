import { useState } from "react";
import { CheckboxGroup, View } from "density-ui/react";

const phaseItems = [
  { value: "research", title: "Research" },
  { value: "design", title: "Design" },
  { value: "build", title: "Build" },
  { value: "launch", title: "Launch", disabled: true },
];

export default function CheckboxGroupExample() {
  const [phases, setPhases] = useState(["research", "design"]);

  return (
    <View align="start" gap="md" padding={false} style={{ maxWidth: "32rem" }}>
      <CheckboxGroup
        value={phases}
        onValueChange={setPhases}
        items={phaseItems}
      />
    </View>
  );
}
