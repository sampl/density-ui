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
        checked={checkedEmphases.outline}
        onCheckedChange={(checked) => updateCheckedEmphasis("outline", checked)}
        emphasis="outline"
      >
        Outline
      </Checkbox>
      <Checkbox
        checked={checkedEmphases.ghostPrimary}
        onCheckedChange={(checked) =>
          updateCheckedEmphasis("ghostPrimary", checked)
        }
        emphasis="ghost-primary"
      >
        Ghost primary
      </Checkbox>
      <Checkbox
        checked={checkedEmphases.ghostSecondary}
        onCheckedChange={(checked) =>
          updateCheckedEmphasis("ghostSecondary", checked)
        }
        emphasis="ghost-secondary"
      >
        Ghost secondary
      </Checkbox>
      <Checkbox
        checked={checkedEmphases.ghostTertiary}
        onCheckedChange={(checked) =>
          updateCheckedEmphasis("ghostTertiary", checked)
        }
        emphasis="ghost-tertiary"
      >
        Ghost tertiary
      </Checkbox>
    </View>
  );
}
