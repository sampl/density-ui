import { Close, View } from "density-ui/react";

export default function CloseAppearanceExample() {
  return (
    <View gap="sm" orientation="horizontal" padding={false} wrap>
      <Close
        appearance="filled"
        emphasis="primary"
        aria-label="Primary filled close"
      />
      <Close
        appearance="outline"
        emphasis="secondary"
        aria-label="Secondary outline close"
      />
      <Close
        appearance="ghost"
        emphasis="tertiary"
        aria-label="Tertiary ghost close"
      />
    </View>
  );
}
