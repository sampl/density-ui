import { useState } from "react";
import { Textarea, View } from "density-ui/react";

export default function TextareaEmphasisExample() {
  const [textareaValues, setTextareaValues] = useState<Record<string, string>>(
    {},
  );
  const updateTextareaValue = (emphasis: string, value: string) => {
    setTextareaValues((currentValues) => ({
      ...currentValues,
      [emphasis]: value,
    }));
  };

  return (
    <View padding="md">
      <Textarea
        value={textareaValues.primary ?? ""}
        onChange={(event) => updateTextareaValue("primary", event.target.value)}
        emphasis="primary"
        placeholder="Primary textarea"
        rows={2}
      />
      <Textarea
        value={textareaValues.secondary ?? ""}
        onChange={(event) =>
          updateTextareaValue("secondary", event.target.value)
        }
        emphasis="secondary"
        placeholder="Secondary textarea"
        rows={2}
      />
      <Textarea
        value={textareaValues.outline ?? ""}
        onChange={(event) => updateTextareaValue("outline", event.target.value)}
        appearance="outline"
        emphasis="primary"
        placeholder="Outline textarea"
        rows={2}
      />
      <Textarea
        value={textareaValues.ghostPrimary ?? ""}
        onChange={(event) =>
          updateTextareaValue("ghostPrimary", event.target.value)
        }
        appearance="ghost"
        emphasis="primary"
        placeholder="Ghost primary textarea"
        rows={2}
      />
      <Textarea
        value={textareaValues.ghostSecondary ?? ""}
        onChange={(event) =>
          updateTextareaValue("ghostSecondary", event.target.value)
        }
        appearance="ghost"
        emphasis="secondary"
        placeholder="Ghost secondary textarea"
        rows={2}
      />
      <Textarea
        value={textareaValues.ghostTertiary ?? ""}
        onChange={(event) =>
          updateTextareaValue("ghostTertiary", event.target.value)
        }
        appearance="ghost"
        emphasis="tertiary"
        placeholder="Ghost tertiary textarea"
        rows={2}
      />
    </View>
  );
}
