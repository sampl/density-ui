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
        title={<>2xs</>}
      />
      <Checkbox
        checked={checkedSizes.xs}
        onCheckedChange={(checked) => updateCheckedSize("xs", checked)}
        size="xs"
        title={<>xs</>}
      />
      <Checkbox
        checked={checkedSizes.sm}
        onCheckedChange={(checked) => updateCheckedSize("sm", checked)}
        size="sm"
        title={<>sm</>}
      />
      <Checkbox
        checked={checkedSizes.md}
        onCheckedChange={(checked) => updateCheckedSize("md", checked)}
        size="md"
        title={<>md</>}
      />
      <Checkbox
        checked={checkedSizes.lg}
        onCheckedChange={(checked) => updateCheckedSize("lg", checked)}
        size="lg"
        title={<>lg</>}
      />
      <Checkbox
        checked={checkedSizes.xl}
        onCheckedChange={(checked) => updateCheckedSize("xl", checked)}
        size="xl"
        title={<>xl</>}
      />
      <Checkbox
        checked={checkedSizes["2xl"]}
        onCheckedChange={(checked) => updateCheckedSize("2xl", checked)}
        size="2xl"
        title={<>2xl</>}
      />
      <Checkbox
        checked={checkedSizes["3xl"]}
        onCheckedChange={(checked) => updateCheckedSize("3xl", checked)}
        size="3xl"
        title={<>3xl</>}
      />
    </View>
  );
}
