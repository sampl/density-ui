import { useState, type ComponentProps } from "react";
import { TimePicker, View } from "density-ui/react";

function Picker({
  appearance,
  emphasis,
}: Pick<ComponentProps<typeof TimePicker>, "appearance" | "emphasis">) {
  const [value, setValue] = useState("09:30");
  return (
    <TimePicker
      appearance={appearance}
      emphasis={emphasis}
      label={`${emphasis} ${appearance}`}
      value={value}
      onValueChange={setValue}
    />
  );
}

export default function TimePickerAppearanceExample() {
  return (
    <View gap="sm" padding={false}>
      <Picker appearance="filled" emphasis="primary" />
      <Picker appearance="outline" emphasis="secondary" />
      <Picker appearance="ghost" emphasis="tertiary" />
    </View>
  );
}
