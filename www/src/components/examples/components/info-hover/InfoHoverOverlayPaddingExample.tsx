import { InfoHover, Text, View } from "density-ui/react";

export default function InfoHoverOverlayPaddingExample() {
  return (
    <View padding="md" align="start" gap="lg">
      <View orientation="horizontal" align="center" padding="none">
        <Text>Tooltip padding</Text>
        <InfoHover
          tooltip="None popup padding"
          padding="none"
          aria-label="Tooltip none popup padding"
        />
        <InfoHover
          tooltip="Small popup padding"
          padding="sm"
          aria-label="Tooltip small popup padding"
        />
        <InfoHover
          tooltip="Medium popup padding"
          padding="md"
          aria-label="Tooltip medium popup padding"
        />
        <InfoHover
          tooltip="Large popup padding"
          padding="lg"
          aria-label="Tooltip large popup padding"
        />
      </View>
      <View orientation="horizontal" align="center" padding="none">
        <Text>Popover padding</Text>
        <InfoHover
          popover={<Text>None popup padding</Text>}
          padding="none"
          aria-label="Popover none popup padding"
        />
        <InfoHover
          popover={<Text>Small popup padding</Text>}
          padding="sm"
          aria-label="Popover small popup padding"
        />
        <InfoHover
          popover={<Text>Medium popup padding</Text>}
          padding="md"
          aria-label="Popover medium popup padding"
        />
        <InfoHover
          popover={<Text>Large popup padding</Text>}
          padding="lg"
          aria-label="Popover large popup padding"
        />
      </View>
    </View>
  );
}
