import { KeyboardShortcut, View } from "density-ui/react";

export default function KeyboardShortcutKeysExample() {
  return (
    <View padding="md" align="start" gap="lg">
      <KeyboardShortcut keys={["F12"]} />
      <KeyboardShortcut keys={["⌘K"]} aria-label="Command K" />
      <KeyboardShortcut keys={["mod", "K"]} />
      <KeyboardShortcut keys={["mod", "shift", "P"]} />
      <KeyboardShortcut keys={["alt", "arrowLeft"]} />
      <KeyboardShortcut keys={["shift", "tab"]} />
    </View>
  );
}
