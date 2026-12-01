import { InfoHover, View } from "density-ui/react";

export default function InfoHoverEmphasisExample() {
  return (
    <View padding="md" orientation="horizontal">
      <InfoHover emphasis="primary" tooltip="Primary" />
      <InfoHover emphasis="secondary" tooltip="Secondary" />
      <InfoHover emphasis="tertiary" tooltip="Tertiary" />
    </View>
  );
}
