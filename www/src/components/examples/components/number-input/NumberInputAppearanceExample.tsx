import { useState, type ComponentProps } from "react";
import { NumberInput, View } from "density-ui/react";

function WidthInput({
  appearance,
  emphasis,
}: Pick<ComponentProps<typeof NumberInput>, "appearance" | "emphasis">) {
  const [width, setWidth] = useState<number | null>(24.5);

  return (
    <NumberInput
      appearance={appearance}
      emphasis={emphasis}
      label={`${emphasis} ${appearance}`}
      value={width}
      onValueChange={setWidth}
      childrenEnd="px"
    />
  );
}

export default function NumberInputAppearanceExample() {
  return (
    <View gap="sm" padding={false}>
      <WidthInput appearance="filled" emphasis="primary" />
      <WidthInput appearance="outline" emphasis="secondary" />
      <WidthInput appearance="ghost" emphasis="tertiary" />
    </View>
  );
}
