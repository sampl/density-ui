import { Alert, View } from "density-ui/react";

export default function AlertPaddingExample() {
  return (
    <View padding="none" gap="md">
      <Alert
        title="None"
        subtitle="The message size stays the same."
        padding="none"
      />
      <Alert
        title="Small"
        subtitle="The message size stays the same."
        padding="sm"
      />
      <Alert
        title="Medium"
        subtitle="The message size stays the same."
        padding="md"
      />
      <Alert
        title="Large"
        subtitle="The message size stays the same."
        padding="lg"
      />
    </View>
  );
}
