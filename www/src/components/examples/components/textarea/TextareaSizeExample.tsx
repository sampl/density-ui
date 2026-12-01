import { useState } from "react";
import { Textarea, View } from "density-ui/react";

export default function TextareaSizeExample() {
  const [textareaValues, setTextareaValues] = useState<Record<string, string>>(
    {},
  );
  const updateTextareaValue = (size: string, value: string) => {
    setTextareaValues((currentValues) => ({ ...currentValues, [size]: value }));
  };

  return (
    <View padding="md">
      <Textarea
        value={textareaValues["2xs"] ?? ""}
        onChange={(event) => updateTextareaValue("2xs", event.target.value)}
        size="2xs"
        placeholder="2xs textarea"
        rows={2}
      />
      <Textarea
        value={textareaValues.xs ?? ""}
        onChange={(event) => updateTextareaValue("xs", event.target.value)}
        size="xs"
        placeholder="xs textarea"
        rows={2}
      />
      <Textarea
        value={textareaValues.sm ?? ""}
        onChange={(event) => updateTextareaValue("sm", event.target.value)}
        size="sm"
        placeholder="sm textarea"
        rows={2}
      />
      <Textarea
        value={textareaValues.md ?? ""}
        onChange={(event) => updateTextareaValue("md", event.target.value)}
        size="md"
        placeholder="md textarea"
        rows={2}
      />
      <Textarea
        value={textareaValues.lg ?? ""}
        onChange={(event) => updateTextareaValue("lg", event.target.value)}
        size="lg"
        placeholder="lg textarea"
        rows={2}
      />
      <Textarea
        value={textareaValues.xl ?? ""}
        onChange={(event) => updateTextareaValue("xl", event.target.value)}
        size="xl"
        placeholder="xl textarea"
        rows={2}
      />
      <Textarea
        value={textareaValues["2xl"] ?? ""}
        onChange={(event) => updateTextareaValue("2xl", event.target.value)}
        size="2xl"
        placeholder="2xl textarea"
        rows={2}
      />
      <Textarea
        value={textareaValues["3xl"] ?? ""}
        onChange={(event) => updateTextareaValue("3xl", event.target.value)}
        size="3xl"
        placeholder="3xl textarea"
        rows={2}
      />
    </View>
  );
}
