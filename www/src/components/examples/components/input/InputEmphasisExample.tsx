import { useState } from "react";
import { Input, View } from "density-ui/react";

export default function InputEmphasisExample() {
  const [inputValues, setInputValues] = useState<Record<string, string>>({});
  const updateInputValue = (emphasis: string, value: string) => {
    setInputValues((currentValues) => ({
      ...currentValues,
      [emphasis]: value,
    }));
  };

  return (
    <View>
      <Input
        value={inputValues.primary ?? ""}
        onChange={(event) => updateInputValue("primary", event.target.value)}
        emphasis="primary"
        placeholder="Primary input"
      />
      <Input
        value={inputValues.secondary ?? ""}
        onChange={(event) => updateInputValue("secondary", event.target.value)}
        emphasis="secondary"
        placeholder="Secondary input"
      />
      <Input
        value={inputValues.outline ?? ""}
        onChange={(event) => updateInputValue("outline", event.target.value)}
        emphasis="outline"
        placeholder="Outline input"
      />
      <Input
        value={inputValues.ghostPrimary ?? ""}
        onChange={(event) =>
          updateInputValue("ghostPrimary", event.target.value)
        }
        emphasis="ghost-primary"
        placeholder="Ghost primary input"
      />
      <Input
        value={inputValues.ghostSecondary ?? ""}
        onChange={(event) =>
          updateInputValue("ghostSecondary", event.target.value)
        }
        emphasis="ghost-secondary"
        placeholder="Ghost secondary input"
      />
      <Input
        value={inputValues.ghostTertiary ?? ""}
        onChange={(event) =>
          updateInputValue("ghostTertiary", event.target.value)
        }
        emphasis="ghost-tertiary"
        placeholder="Ghost tertiary input"
      />
    </View>
  );
}
