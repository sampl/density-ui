import { KeyboardShortcut, Table } from "density-ui/react";

export default function KeyboardShortcutPlatformExample() {
  return (
    <Table
      aria-label="Keyboard shortcut platform comparison"
      dividers
      columns={[
        { key: "platform", header: "Platform", rowHeader: true },
        { key: "shortcut", header: "Shortcut" },
      ]}
      rows={[
        {
          platform: 'platform="auto"',
          shortcut: (
            <KeyboardShortcut
              keys={["mod", "ctrl", "alt", "shift", "meta", "K"]}
              platform="auto"
            />
          ),
        },
        {
          platform: 'platform="mac"',
          shortcut: (
            <KeyboardShortcut
              keys={["mod", "ctrl", "alt", "shift", "meta", "K"]}
              platform="mac"
            />
          ),
        },
        {
          platform: 'platform="windows"',
          shortcut: (
            <KeyboardShortcut
              keys={["mod", "ctrl", "alt", "shift", "meta", "K"]}
              platform="windows"
            />
          ),
        },
      ]}
    />
  );
}
