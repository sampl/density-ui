import { useState, type ComponentProps } from "react";
import { ColorPicker, View } from "density-ui/react";

function Picker({
  appearance,
  emphasis,
}: Pick<ComponentProps<typeof ColorPicker>, "appearance" | "emphasis">) {
  const [value, setValue] = useState("#336699");
  return (
    <ColorPicker
      appearance={appearance}
      emphasis={emphasis}
      label={`${emphasis} ${appearance}`}
      value={value}
      onValueChange={setValue}
    />
  );
}

export default function ColorPickerAppearanceExample() {
  return (
    <View gap="sm" padding={false}>
      <Picker appearance="filled" emphasis="primary" />
      <Picker appearance="outline" emphasis="secondary" />
      <Picker appearance="ghost" emphasis="tertiary" />
    </View>
  );
}
