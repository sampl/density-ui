import { Toast, View } from "density-ui/react";

export default function ToastPaddingExample() {
  return (
    <View padding="none" gap="md">
      <Toast
        title="None"
        subtitle="The message size stays the same."
        padding="none"
      />
      <Toast
        title="Small"
        subtitle="The message size stays the same."
        padding="sm"
      />
      <Toast
        title="Medium"
        subtitle="The message size stays the same."
        padding="md"
      />
      <Toast
        title="Large"
        subtitle="The message size stays the same."
        padding="lg"
      />
    </View>
  );
}
