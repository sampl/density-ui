import { Toast, View } from "density-base-ui";

export default function ToastColorExample() {
  return (
    <View>
      <Toast color="destructive" title="Upload failed" />
      <Toast color="warning" title="Storage almost full" />
      <Toast color="success" title="File uploaded" />
    </View>
  );
}
