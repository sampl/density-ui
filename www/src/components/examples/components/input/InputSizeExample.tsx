import { useState } from "react";
import { Input, View } from "density-ui/react";

export default function InputSizeExample() {
  const [inputValues, setInputValues] = useState<Record<string, string>>({});
  const updateInputValue = (size: string, value: string) => {
    setInputValues((currentValues) => ({ ...currentValues, [size]: value }));
  };

  return (
    <View padding="md">
      <Input
        value={inputValues["2xs"] ?? ""}
        onChange={(event) => updateInputValue("2xs", event.target.value)}
        size="2xs"
        placeholder="2xs input"
      />
      <Input
        value={inputValues.xs ?? ""}
        onChange={(event) => updateInputValue("xs", event.target.value)}
        size="xs"
        placeholder="xs input"
      />
      <Input
        value={inputValues.sm ?? ""}
        onChange={(event) => updateInputValue("sm", event.target.value)}
        size="sm"
        placeholder="sm input"
      />
      <Input
        value={inputValues.md ?? ""}
        onChange={(event) => updateInputValue("md", event.target.value)}
        size="md"
        placeholder="md input"
      />
      <Input
        value={inputValues.lg ?? ""}
        onChange={(event) => updateInputValue("lg", event.target.value)}
        size="lg"
        placeholder="lg input"
      />
      <Input
        value={inputValues.xl ?? ""}
        onChange={(event) => updateInputValue("xl", event.target.value)}
        size="xl"
        placeholder="xl input"
      />
      <Input
        value={inputValues["2xl"] ?? ""}
        onChange={(event) => updateInputValue("2xl", event.target.value)}
        size="2xl"
        placeholder="2xl input"
      />
      <Input
        value={inputValues["3xl"] ?? ""}
        onChange={(event) => updateInputValue("3xl", event.target.value)}
        size="3xl"
        placeholder="3xl input"
      />
    </View>
  );
}
