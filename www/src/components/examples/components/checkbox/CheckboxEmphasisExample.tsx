import { useState } from "react";
import { Checkbox, View } from "density-ui/react";

export default function CheckboxEmphasisExample() {
  const [checkedEmphases, setCheckedEmphases] = useState<
    Record<string, boolean>
  >({});
  const updateCheckedEmphasis = (emphasis: string, checked: boolean) => {
    setCheckedEmphases((currentEmphases) => ({
      ...currentEmphases,
      [emphasis]: checked,
    }));
  };

  return (
    <View align="start" gap="md" padding={false}>
      <Checkbox
        checked={checkedEmphases.primary}
        onCheckedChange={(checked) => updateCheckedEmphasis("primary", checked)}
        emphasis="primary"
      >
        Primary
      </Checkbox>
      <Checkbox
        checked={checkedEmphases.secondary}
        onCheckedChange={(checked) =>
          updateCheckedEmphasis("secondary", checked)
        }
        emphasis="secondary"
      >
        Secondary
      </Checkbox>
      <Checkbox
        checked={checkedEmphases.tertiary}
        onCheckedChange={(checked) =>
          updateCheckedEmphasis("tertiary", checked)
        }
        emphasis="tertiary"
      >
        Tertiary
      </Checkbox>
    </View>
  );
}
