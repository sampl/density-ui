import { InfoHover, Text, View } from "density-ui/react";

export default function InfoHoverOverlayPaddingExample() {
  return (
    <View align="start" gap="lg">
      <View orientation="horizontal" align="center" padding={false}>
        <Text>Tooltip padding</Text>
        <InfoHover
          tooltip="Without popup padding"
          padding={false}
          aria-label="Tooltip without popup padding"
        />
        <InfoHover
          tooltip="With popup padding"
          padding
          aria-label="Tooltip with popup padding"
        />
      </View>
      <View orientation="horizontal" align="center" padding={false}>
        <Text>Popover padding</Text>
        <InfoHover
          popover={<Text>Without popup padding</Text>}
          padding={false}
          aria-label="Popover without popup padding"
        />
        <InfoHover
          popover={<Text>With popup padding</Text>}
          padding
          aria-label="Popover with popup padding"
        />
      </View>
    </View>
  );
}
