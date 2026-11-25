import { Text, Toast, View } from "density-ui/react";

export default function ToastSubtitleExample() {
  return (
    <View gap="lg" padding={false}>
      {(["vertical", "horizontal"] as const).map((textOrientation) => (
        <View key={textOrientation} gap="xs" padding={false}>
          <Text title>
            {textOrientation === "vertical" ? "Vertical" : "Horizontal"}
          </Text>
          <Toast
            title="File uploaded"
            subtitle="Your file is ready to share."
            textOrientation={textOrientation}
          />
        </View>
      ))}
    </View>
  );
}
