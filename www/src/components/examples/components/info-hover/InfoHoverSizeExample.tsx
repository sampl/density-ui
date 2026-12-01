import { InfoHover, View } from "density-ui/react";

export default function InfoHoverSizeExample() {
  return (
    <View padding="md" orientation="horizontal" align="center">
      <InfoHover size="2xs" tooltip="Extra extra small" />
      <InfoHover size="xs" tooltip="Extra small" />
      <InfoHover size="sm" tooltip="Small" />
      <InfoHover size="md" tooltip="Medium" />
      <InfoHover size="lg" tooltip="Large" />
      <InfoHover size="xl" tooltip="Extra large" />
      <InfoHover size="2xl" tooltip="Extra extra large" />
      <InfoHover size="3xl" tooltip="Extra extra extra large" />
    </View>
  );
}
