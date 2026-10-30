import { useState } from "react";
import { Button, Input, Label, View } from "density-ui/react";

const sizeValues = ["2xs", "xs", "sm", "md", "lg", "xl", "2xl", "3xl"] as const;

export default function StyleSizeExample() {
  const [inputValues, setInputValues] = useState<Record<string, string>>({});

  const updateInputValue = (size: string, value: string) => {
    setInputValues((currentValues) => ({ ...currentValues, [size]: value }));
  };

  return (
    <View align="stretch" gap="md" padding={false}>
      {sizeValues.map((size) => (
        <View
          key={size}
          align="center"
          gap="md"
          layout="grid"
          padding={false}
          style={{ gridTemplateColumns: "3rem minmax(0, 1fr) auto" }}
        >
          <Label size="xs">{size}</Label>
          <Input
            emphasis="primary"
            value={inputValues[size] ?? ""}
            onChange={(event) => updateInputValue(size, event.target.value)}
            placeholder={`${size} input`}
            size={size}
          />
          <Button emphasis="secondary" size={size}>
            Button
          </Button>
        </View>
      ))}
    </View>
  );
}
