import { InfoHover, View } from "density-ui/react";

export default function InfoHoverHoverDelayExample() {
  return (
    <View padding="md" orientation="horizontal">
      <InfoHover tooltip="Opens immediately by default" />
      <InfoHover hoverDelay={600} tooltip="Opens after 600 milliseconds" />
      <InfoHover hoverDelay={1200} tooltip="Opens after 1,200 milliseconds" />
    </View>
  );
}
