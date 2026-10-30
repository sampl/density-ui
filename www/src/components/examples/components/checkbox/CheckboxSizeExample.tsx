import { useState } from "react";
import { Checkbox, View } from "density-ui/react";

export default function CheckboxSizeExample() {
  const [checkedSizes, setCheckedSizes] = useState<Record<string, boolean>>({});
  const updateCheckedSize = (size: string, checked: boolean) => {
    setCheckedSizes((currentSizes) => ({ ...currentSizes, [size]: checked }));
  };

  return (
    <View align="start" gap="md" padding={false}>
      <Checkbox
        checked={checkedSizes["2xs"]}
        onCheckedChange={(checked) => updateCheckedSize("2xs", checked)}
        size="2xs"
      >
        2xs
      </Checkbox>
      <Checkbox
        checked={checkedSizes.xs}
        onCheckedChange={(checked) => updateCheckedSize("xs", checked)}
        size="xs"
      >
        xs
      </Checkbox>
      <Checkbox
        checked={checkedSizes.sm}
        onCheckedChange={(checked) => updateCheckedSize("sm", checked)}
        size="sm"
      >
        sm
      </Checkbox>
      <Checkbox
        checked={checkedSizes.md}
        onCheckedChange={(checked) => updateCheckedSize("md", checked)}
        size="md"
      >
        md
      </Checkbox>
      <Checkbox
        checked={checkedSizes.lg}
        onCheckedChange={(checked) => updateCheckedSize("lg", checked)}
        size="lg"
      >
        lg
      </Checkbox>
      <Checkbox
        checked={checkedSizes.xl}
        onCheckedChange={(checked) => updateCheckedSize("xl", checked)}
        size="xl"
      >
        xl
      </Checkbox>
      <Checkbox
        checked={checkedSizes["2xl"]}
        onCheckedChange={(checked) => updateCheckedSize("2xl", checked)}
        size="2xl"
      >
        2xl
      </Checkbox>
      <Checkbox
        checked={checkedSizes["3xl"]}
        onCheckedChange={(checked) => updateCheckedSize("3xl", checked)}
        size="3xl"
      >
        3xl
      </Checkbox>
    </View>
  );
}
