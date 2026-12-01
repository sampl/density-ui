import { KeyboardShortcut, View } from "density-ui/react";

export default function KeyboardShortcutSizeExample() {
  return (
    <View padding="md" align="start" gap="lg">
      <KeyboardShortcut keys={["mod", "K"]} size="2xs" />
      <KeyboardShortcut keys={["mod", "K"]} size="xs" />
      <KeyboardShortcut keys={["mod", "K"]} size="sm" />
      <KeyboardShortcut keys={["mod", "K"]} size="md" />
      <KeyboardShortcut keys={["mod", "K"]} size="lg" />
      <KeyboardShortcut keys={["mod", "K"]} size="xl" />
      <KeyboardShortcut keys={["mod", "K"]} size="2xl" />
      <KeyboardShortcut keys={["mod", "K"]} size="3xl" />
    </View>
  );
}
