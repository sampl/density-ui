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
    <View>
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
        emphasis="outline"
        placeholder="Outline textarea"
        rows={2}
      />
      <Textarea
        value={textareaValues.ghostPrimary ?? ""}
        onChange={(event) =>
          updateTextareaValue("ghostPrimary", event.target.value)
        }
        emphasis="ghost-primary"
        placeholder="Ghost primary textarea"
        rows={2}
      />
      <Textarea
        value={textareaValues.ghostSecondary ?? ""}
        onChange={(event) =>
          updateTextareaValue("ghostSecondary", event.target.value)
        }
        emphasis="ghost-secondary"
        placeholder="Ghost secondary textarea"
        rows={2}
      />
      <Textarea
        value={textareaValues.ghostTertiary ?? ""}
        onChange={(event) =>
          updateTextareaValue("ghostTertiary", event.target.value)
        }
        emphasis="ghost-tertiary"
        placeholder="Ghost tertiary textarea"
        rows={2}
      />
    </View>
  );
}
