import { KeyboardShortcut, View } from "density-ui/react";

export default function KeyboardShortcutEmphasisExample() {
  return (
    <View padding="md" align="start" gap="lg">
      <KeyboardShortcut keys={["mod", "K"]} emphasis="primary" />
      <KeyboardShortcut keys={["mod", "K"]} emphasis="secondary" />
      <KeyboardShortcut keys={["mod", "K"]} emphasis="tertiary" />
    </View>
  );
}
