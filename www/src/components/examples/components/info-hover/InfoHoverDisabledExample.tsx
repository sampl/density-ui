import { InfoHover, View } from "density-ui/react";

export default function InfoHoverDisabledExample() {
  return (
    <View orientation="horizontal">
      <InfoHover tooltip="Available information" />
      <InfoHover disabled tooltip="Unavailable information" />
    </View>
  );
}
