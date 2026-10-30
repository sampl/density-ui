import { useState } from "react";
import { Select, View } from "density-ui/react";

const items = [
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" },
];

type PaddingSelectProps = {
  padding?: boolean;
};

function PaddingSelect({ padding }: PaddingSelectProps) {
  const [value, setValue] = useState("weekly");
  const updateValue = (nextValue: unknown) => {
    if (typeof nextValue === "string") {
      setValue(nextValue);
    }
  };

  return (
    <Select
      items={items}
      onValueChange={updateValue}
      padding={padding}
      value={value}
    />
  );
}

export default function SelectPaddingExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <PaddingSelect padding={false} />
      <PaddingSelect />
    </View>
  );
}
