import { useState, type ComponentProps } from "react";
import { DatePicker, View } from "density-ui/react";

function Picker({
  appearance,
  emphasis,
}: Pick<ComponentProps<typeof DatePicker>, "appearance" | "emphasis">) {
  const [value, setValue] = useState("2026-11-25");
  return (
    <DatePicker
      appearance={appearance}
      emphasis={emphasis}
      label={`${emphasis} ${appearance}`}
      value={value}
      onValueChange={setValue}
    />
  );
}

export default function DatePickerAppearanceExample() {
  return (
    <View gap="sm" padding={false}>
      <Picker appearance="filled" emphasis="primary" />
      <Picker appearance="outline" emphasis="secondary" />
      <Picker appearance="ghost" emphasis="tertiary" />
    </View>
  );
}
