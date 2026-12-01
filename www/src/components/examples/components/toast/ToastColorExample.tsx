import { Toast, View } from "density-ui/react";

export default function ToastColorExample() {
  return (
    <View padding="md">
      <Toast color="destructive" title="Upload failed" />
      <Toast color="warning" title="Storage almost full" />
      <Toast color="success" title="File uploaded" />
    </View>
  );
}
